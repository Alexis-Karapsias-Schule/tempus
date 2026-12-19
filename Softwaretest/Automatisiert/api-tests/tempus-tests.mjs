#!/usr/bin/env node
// Automatisierte Black-Box-Tests der Tempus-HTTP-Schnittstelle.
// Aufruf:  node tempus-tests.mjs --umgebung lokal|testsystem [--suite alle|ze|fe|rr|si|ab|as|lp|rest] [--benutzer 50] [--runden 5]
// Details: Softwaretest/README.md
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { Umgebung, Client, Protokoll, pause, hhmm, fmtMin, zufall, sha256kurz, perzentil, wochentag, tageImMonat, vormonat, findeBuchung, schnappschuss } from './lib.mjs';

const hier = dirname(fileURLToPath(import.meta.url));
const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith('--') ? [...acc, [a.slice(2), all[i + 1]?.startsWith('--') || all[i + 1] === undefined ? 'true' : all[i + 1]]] : acc), []));
const umgebungName = args.umgebung || 'lokal';
const cfg = JSON.parse((await readFile(join(hier, `konfiguration.${umgebungName}.json`), 'utf8')).replace(/^\uFEFF/, ''));
if (process.env.TEMPUS_BASE_URL) cfg.baseUrl = process.env.TEMPUS_BASE_URL;
const suiten = (args.suite || 'alle').split(',');
const aktiv = (s) => suiten.includes('alle') || suiten.includes(s);
const env = new Umgebung(cfg);
const lauf = 'AT' + new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12) + '-' + zufall(2);
const P = new Protokoll();
const K = cfg.konten;

// Konten anmelden ------------------------------------------------------------
const clients = {};
async function konto(rolle) {
  if (clients[rolle]) return clients[rolle];
  const c = new Client(env, K[rolle], rolle);
  const r = await c.anmelden();
  if (r.status !== 204) throw new Error(`Anmeldung ${rolle} (${K[rolle]}) fehlgeschlagen: HTTP ${r.status} ${r.text}`);
  c.state = await c.stand();
  return (clients[rolle] = c);
}

// Hilfsfunktionen ----------------------------------------------------------
const netto = (e) => e.toMin - e.fromMin - e.pause;
const tagZeile = (s, d) => s.days.find((x) => x.day === d);
const statsVon = (s, name) => s.stats.find((x) => x.name === name)?.minutes ?? 0;
function blockierendeAbsenz(s, d) { return s.absences.some((a) => (a.status === 'Beantragt' || a.status === 'Bewilligt') && a.von <= d && a.bis >= d); }
/** Vergangene Tage des Monats ohne Buchung und ohne Abwesenheit, optional nach Plan gefiltert. */
function freieTage(s, { mitPlan } = {}) {
  return s.days.filter((z) => z.day < s.today && z.arbeit === 0 && !blockierendeAbsenz(s, z.day)
    && !s.entries.some((e) => e.day === z.day) && (mitPlan === undefined || (mitPlan ? z.plan > 0 : z.plan === 0))).map((z) => z.day);
}
async function arbeitsmonat(c, mindestTage = 1, opts = {}) {
  let monat = (await c.stand()).today.slice(0, 7);
  for (let i = 0; i < 2; i++) {
    const s = await c.stand(monat);
    if (!s.closed && freieTage(s, opts).length >= mindestTage) return { monat, s };
    monat = vormonat(monat);
  }
  return { monat: null, s: null };
}
const buchung = (day, from, to, pause, projectId, note) => ({ day, from, to, pause, projectId, note });
const projektId = (s, i = 0) => [...s.projects].sort((a, b) => a.id - b.id)[i].id;
const projektName = (s, id) => s.projects.find((p) => p.id === id).name;
async function idVonLogin(login) {
  const adm = await konto('administration');
  const p = adm.state.people.find((x) => x.login === login);
  if (!p) throw new Error('Login nicht gefunden: ' + login);
  return p.id;
}
function erwarteFehler(t, r, status, stichworte, was) {
  t.gleich(`${was}: HTTP-Status`, r.status, status);
  const msg = r.json?.error ?? '';
  for (const w of stichworte) t.pruefe(`${was}: Meldung nennt «${w}»`, msg.toLowerCase().includes(w.toLowerCase()), `enthält «${w}»`, msg || '(leer)');
  return msg;
}
// Wiederholt einen Abruf bei Netzwerkfehlern (Testsystem unter Last), damit das Aufräumen nicht abbricht.
async function mitWiederholung(fn, versuche = 4) {
  for (let i = 1; ; i++) {
    try { return await fn(); } catch (e) { if (i >= versuche) throw e; await new Promise((r) => setTimeout(r, 1000 * i)); }
  }
}
async function loescheMarkierte(c, monat, marker) {
  const s = await mitWiederholung(() => c.stand(monat)); let n = 0;
  for (const e of s.entries.filter((e) => e.note.startsWith(marker))) {
    let r = await c.raw('DELETE', `/api/entries/${e.id}`);
    for (let i = 1; r.status === 0 && i < 4; i++) { await new Promise((w) => setTimeout(w, 1000 * i)); r = await c.raw('DELETE', `/api/entries/${e.id}`); }
    if (r.status === 204) n++;
  }
  return n;
}

// Umgebung und Version erfassen -------------------------------------------
async function versionErfassen() {
  const anon = new Client(env, '');
  const info = { lauf, umgebung: cfg.name, baseUrl: env.base.replace(/^(https?:\/\/[^/]+).*/, '$1'), start: new Date().toISOString(), node: process.version };
  for (const f of ['tempus.js', 'tempus.css', 'index.html']) {
    const r = await fetch(env.base + '/' + f, { headers: env.basic ? { Authorization: env.basic } : {} });
    info['sha256_' + f] = r.ok ? sha256kurz(Buffer.from(await r.arrayBuffer())) : `HTTP ${r.status}`;
  }
  const r = await anon.get('/api/state');
  info.server = r.headers.get('server'); info.serverDatum = r.headers.get('date');
  try { info.quellstandLokal = execSync('git rev-parse --short HEAD', { cwd: hier }).toString().trim(); } catch { info.quellstandLokal = 'unbekannt'; }
  try { info.arbeitsverzeichnisSauber = execSync('git status --porcelain -- ../../../Tempus.Core ../../../Tempus.Web', { cwd: hier }).toString().trim() === ''; } catch { /* ohne git */ }
  return info;
}

// ===========================================================================
// ZE · Zeiterfassung (Risiko R1)
// ===========================================================================
async function suiteZeiterfassung() {
  const M = await konto('mitarbeit');
  const { monat, s: s0 } = await arbeitsmonat(M, 1);
  const marker = `${lauf}-ZE`;
  let tag, idE, pA, pB, basis;
  await P.fall('ZE-01', 'Arbeitszeit erfassen: 08:00–12:30, 30 min Pause ergibt 240 Minuten in Journal und Projektsumme', 'R1', async (t) => {
    if (!monat) t.blockiert('kein offener Monat mit freiem vergangenem Tag');
    tag = freieTage(s0)[0]; pA = projektId(s0, 0); pB = projektId(s0, 1); basis = s0;
    t.notiz(`Person ${M.login}, Monat ${monat}, Tag ${tag}, Projekt ${projektName(s0, pA)}`);
    const r = await M.raw('POST', '/api/entries', buchung(tag, '08:00', '12:30', 30, pA, marker + '-1'));
    t.gleich('POST /api/entries Status', r.status, 204);
    t.pruefe('Antwortzeit ≤ 1000 ms', r.ms <= 1000, '≤ 1000 ms', Math.round(r.ms) + ' ms');
    const s = await M.stand(monat); const e = findeBuchung(s, marker + '-1'); idE = e?.id;
    t.pruefe('Buchung im Journal vorhanden', !!e, 'vorhanden', e ? `#${e.id}` : 'fehlt');
    t.gleich('Journal: Nettominuten', e && netto(e), 240);
    t.gleich('Tageszeile: Arbeit', tagZeile(s, tag).arbeit, 240);
    t.gleich('Projektsumme (Übersicht) +240', statsVon(s, projektName(s, pA)) - statsVon(basis, projektName(s, pA)), 240);
    t.gleich('Monatsarbeit +240', s.summary.actual - basis.summary.actual, 240);
    t.gleich('Saldo +240', s.summary.balance - basis.summary.balance, 240);
    t.pruefe('Änderungsprotokoll enthält die Erfassung', s.audit.some((a) => a.action.includes(`erfasst · ${tag} 08:00–12:30`)), 'Eintrag «Arbeitszeit erfasst»', s.audit[0]?.action);
  });
  await P.fall('ZE-02', 'Mehrere Buchungen pro Tag, direkt anschliessend und mit Ende 24:00', 'R1', async (t) => {
    if (!idE) t.blockiert('ZE-01 nicht erfolgreich');
    const r1 = await M.raw('POST', '/api/entries', buchung(tag, '12:30', '13:00', 0, pA, marker + '-2'));
    t.gleich('Anschlussbuchung 12:30–13:00 (Grenzfall: direkt folgend) Status', r1.status, 204);
    const r2 = await M.raw('POST', '/api/entries', buchung(tag, '23:30', '24:00', 0, pB, marker + '-3'));
    t.gleich('Buchung bis 24:00 (Grenzfall) Status', r2.status, 204);
    const s = await M.stand(monat);
    t.gleich('Anzahl Buchungen am Tag', s.entries.filter((e) => e.day === tag).length, 3);
    t.gleich('Tagesarbeit 240+30+30', tagZeile(s, tag).arbeit, 300);
  });
  await P.fall('ZE-03', 'Arbeitszeit ändern (Zeit, Pause, Projekt) und neu berechnen', 'R1', async (t) => {
    if (!idE) t.blockiert('ZE-01 nicht erfolgreich');
    const vor = await M.stand(monat);
    const r = await M.raw('PUT', `/api/entries/${idE}`, buchung(tag, '07:30', '12:00', 15, pB, marker + '-1'));
    t.gleich('PUT Status', r.status, 204);
    const s = await M.stand(monat); const e = s.entries.find((x) => x.id === idE);
    t.pruefe('Gleiche Buchungs-ID bleibt bestehen', !!e, `#${idE}`, e ? 'vorhanden' : 'fehlt');
    t.gleich('Neuer Beginn', e?.fromMin, 450); t.gleich('Neues Ende', e?.toMin, 720); t.gleich('Neue Pause', e?.pause, 15);
    t.gleich('Neues Projekt', e?.projectId, pB);
    t.gleich('Nettominuten', e && netto(e), 255);
    t.gleich('Projekt A −240', statsVon(s, projektName(s, pA)) - statsVon(vor, projektName(s, pA)), -240);
    t.gleich('Projekt B +255', statsVon(s, projektName(s, pB)) - statsVon(vor, projektName(s, pB)), 255);
    t.gleich('Monatsarbeit +15', s.summary.actual - vor.summary.actual, 15);
    t.pruefe('Änderungsprotokoll enthält Korrektur', s.audit.some((a) => a.action.includes('korrigiert')), 'Eintrag «korrigiert»', s.audit[0]?.action);
  });
  await P.fall('ZE-04', 'Korrekte Buchungen bleiben gespeichert (neue Sitzung, nach Fehleingabe)', 'R1', async (t) => {
    if (!idE) t.blockiert('ZE-01 nicht erfolgreich');
    const vor = await M.stand(monat);
    const bad = await M.raw('PUT', `/api/entries/${idE}`, buchung(tag, '07:30', '12:00', 999, pB, marker + '-1'));
    t.gleich('Fehlerhafte Korrektur wird abgewiesen', bad.status, 400);
    const zweit = new Client(env, M.login); const a = await zweit.anmelden();
    t.gleich('Zweite, unabhängige Sitzung', a.status, 204);
    const s = await zweit.stand(monat);
    t.pruefe('Buchungen und Summen in neuer Sitzung identisch', schnappschuss(s) === schnappschuss(vor), 'identischer Datenstand', schnappschuss(s) === schnappschuss(vor) ? 'identisch' : 'abweichend');
    t.gleich('Buchung nach Fehleingabe unverändert (Pause)', s.entries.find((x) => x.id === idE)?.pause, 15);
    await zweit.abmelden();
  });
  await P.fall('ZE-05', 'Eigene Buchungen löschen stellt Ausgangszustand wieder her', 'R1', async (t) => {
    if (!idE) t.blockiert('ZE-01 nicht erfolgreich');
    const n = await loescheMarkierte(M, monat, marker);
    t.gleich('Gelöschte Testbuchungen', n, 3);
    const s = await M.stand(monat);
    t.gleich('Monatsarbeit wie vor dem Test', s.summary.actual, basis.summary.actual);
    t.gleich('Saldo wie vor dem Test', s.summary.balance, basis.summary.balance);
    t.pruefe('Löschung protokolliert', s.audit.some((a) => a.action.startsWith('Arbeitszeit gelöscht')), 'Eintrag «gelöscht»', s.audit[0]?.action);
  });
  await P.fall('ZE-06', 'Stempeluhr: starten, Doppelstart abweisen, verwerfen, starten/stoppen ergibt Buchung', 'R1', async (t) => {
    const s0 = await M.stand();
    if (s0.timer) t.blockiert('Bei der Testperson läuft bereits eine Stempeluhr');
    if (s0.absences.some((a) => a.status === 'Bewilligt' && a.von <= s0.today && a.bis >= s0.today)) t.blockiert('heute bewilligte Abwesenheit');
    const pid = projektId(s0, 0);
    let r = await M.raw('POST', '/api/timer/start', { projectId: pid, note: marker + '-uhr' });
    t.gleich('Start Status', r.status, 204);
    let s = await M.stand(); t.pruefe('Status «läuft» (timer gesetzt)', !!s.timer, 'timer gesetzt', JSON.stringify(s.timer));
    r = await M.raw('POST', '/api/timer/start', { projectId: pid, note: 'x' });
    erwarteFehler(t, r, 400, ['läuft bereits'], 'Zweiter Start');
    r = await M.raw('DELETE', '/api/timer');
    t.gleich('Verwerfen Status', r.status, 204);
    s = await M.stand(); t.gleich('Nach Verwerfen keine Uhr', s.timer, null);
    t.gleich('Verwerfen erzeugt keine Buchung', s.entries.length, s0.entries.length);
    if (args['ohne-stoppen'] === 'true') { t.notiz('Stoppen übersprungen (--ohne-stoppen)'); return; }
    r = await M.raw('POST', '/api/timer/start', { projectId: pid, note: marker + '-uhr' });
    t.gleich('Neustart Status', r.status, 204);
    const st = (await M.stand()).timer;
    r = await M.raw('POST', '/api/timer/stop', { pause: 0 });
    erwarteFehler(t, r, 400, ['Minute'], 'Stoppen vor einer vollen Minute');
    t.notiz('Warte 61 Sekunden auf eine volle Minute …');
    await pause(61000);
    r = await M.raw('POST', '/api/timer/stop', { pause: 0 });
    t.gleich('Stoppen Status', r.status, 204);
    s = await M.stand(); const e = findeBuchung(s, marker + '-uhr');
    t.pruefe('Buchung aus Stempeluhr vorhanden', !!e, 'vorhanden', e ? `${e.day} ${hhmm(e.fromMin)}–${hhmm(e.toMin)}` : 'fehlt');
    t.gleich('Buchung beginnt bei gespeicherter Startzeit', e?.fromMin, st?.fromMin);
    t.pruefe('Dauer ≥ 1 Minute', e && netto(e) >= 1, '≥ 1', e && netto(e));
    t.gleich('Uhr nach Stoppen gestoppt', s.timer, null);
    if (e) { r = await M.raw('DELETE', `/api/entries/${e.id}`); t.gleich('Aufräumen: Stempelbuchung gelöscht', r.status, 204); }
  });
}

// ===========================================================================
// FE · Fehleingaben (Risiko R4)
// ===========================================================================
async function suiteFehleingaben() {
  const M = await konto('mitarbeit');
  const { monat, s: s0 } = await arbeitsmonat(M, 1);
  const marker = `${lauf}-FE`;
  if (!monat) { await P.fall('FE-00', 'Vorbereitung Fehleingaben', 'R4', (t) => t.blockiert('kein freier Tag')); return; }
  const tag = freieTage(s0)[0]; const pid = projektId(s0, 0);
  let r = await M.raw('POST', '/api/entries', buchung(tag, '08:00', '10:00', 0, pid, marker + '-basis'));
  const basisId = findeBuchung(await M.stand(monat), marker + '-basis')?.id;
  const morgen = new Date(Date.parse(s0.today + 'T12:00:00Z') + 86400000).toISOString().slice(0, 10);
  const vorEintritt = new Date(Date.parse(M.state.actor.start + 'T12:00:00Z') - 86400000).toISOString().slice(0, 10);
  const faelle = [
    ['FE-01', 'Ende vor Beginn', 'POST', '/api/entries', buchung(tag, '14:00', '13:00', 0, pid, marker), ['Ende', 'nach dem Beginn']],
    ['FE-02', 'Pause so lang wie die Anwesenheit (Grenzwert)', 'POST', '/api/entries', buchung(tag, '13:00', '14:00', 60, pid, marker), ['Pause', 'kürzer']],
    ['FE-03', 'Negative Pause', 'POST', '/api/entries', buchung(tag, '13:00', '14:00', -5, pid, marker), ['Pause']],
    ['FE-04', 'Überschneidung mit gespeicherter Buchung', 'POST', '/api/entries', buchung(tag, '09:59', '11:00', 0, pid, marker), ['überschneidet']],
    ['FE-05', 'Datum in der Zukunft (morgen)', 'POST', '/api/entries', buchung(morgen, '08:00', '09:00', 0, pid, marker), ['ausserhalb']],
    ['FE-06', 'Datum vor dem Eintritt', 'POST', '/api/entries', buchung(vorEintritt, '08:00', '09:00', 0, pid, marker), ['ausserhalb']],
    ['FE-07', 'Ungültiges Kalenderdatum 30. Februar', 'POST', '/api/entries', buchung('2026-02-30', '08:00', '09:00', 0, pid, marker), ['gültiges Datum']],
    ['FE-08', 'Jahr ausserhalb 2000–2099', 'POST', '/api/entries', buchung('1999-12-31', '08:00', '09:00', 0, pid, marker), ['2000', '2099']],
    ['FE-09', 'Zeitformat 25:00', 'POST', '/api/entries', buchung(tag, '13:00', '25:00', 0, pid, marker), ['HH:mm']],
    ['FE-10', 'Notiz mit 301 Zeichen (Grenzwert +1)', 'POST', '/api/entries', buchung(tag, '13:00', '14:00', 0, pid, 'x'.repeat(301)), ['300']],
    ['FE-11', 'Unbekanntes Projekt', 'POST', '/api/entries', buchung(tag, '13:00', '14:00', 0, 999999, marker), ['Projekt']],
    ['FE-12', 'Pause als Text statt Zahl (Typfehler)', 'POST', '/api/entries', `{"day":"${tag}","from":"13:00","to":"14:00","pause":"zehn","projectId":${pid},"note":""}`, ['Pause']],
    ['FE-13', 'Korrektur mit zu langer Pause an gespeicherter Buchung', 'PUT', `/api/entries/${basisId}`, buchung(tag, '08:00', '10:00', 500, pid, marker + '-basis'), ['Pause']],
    ['FE-14', 'Abwesenheit mit umgekehrtem Zeitraum', 'POST', '/api/absences', { von: '2099-12-20', bis: '2099-12-10', kind: 'Ferien', note: marker }, ['Zeitraum', 'ungültig']],
    ['FE-15', 'Unbekannte Abwesenheitsart', 'POST', '/api/absences', { von: '2099-12-10', bis: '2099-12-10', kind: 'Urlaub', note: marker }, ['Abwesenheitsart']],
    ['FE-16', 'Leeres Datum (Pflichtfeld)', 'POST', '/api/entries', buchung('', '08:00', '09:00', 0, pid, marker), ['Datum']],
  ];
  for (const [id, titel, method, path, body, stichworte] of faelle) {
    await P.fall(id, 'Fehleingabe: ' + titel, 'R4', async (t) => {
      if (!basisId) t.blockiert('Basisbuchung konnte nicht angelegt werden: ' + r.text);
      const vor = await M.stand(monat);
      const res = await M.raw(method, path, body);
      const msg = erwarteFehler(t, res, 400, stichworte, 'Abweisung');
      t.notiz(`Meldung: «${msg}»`);
      const nach = await M.stand(monat);
      t.pruefe('Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten)', schnappschuss(vor) === schnappschuss(nach), 'identisch', schnappschuss(vor) === schnappschuss(nach) ? 'identisch' : 'abweichend');
    });
  }
  await loescheMarkierte(M, monat, marker);
}

// ===========================================================================
// RR · Rollenrechte (Risiko R3)
// ===========================================================================
async function suiteRollen() {
  const rollen = { mitarbeit: 'Mitarbeit', mitarbeit2: 'Mitarbeit', projektleitung: 'Projektleitung', projektleitung2: 'Projektleitung', entwicklungsleitung: 'Entwicklungsleitung', hr: 'HR', administration: 'Administration' };
  const C = {};
  await P.fall('RR-01', 'Testkonten sind den Geschäftsrollen zugeordnet', 'R3', async (t) => {
    for (const [k, rolle] of Object.entries(rollen)) {
      C[k] = await konto(k);
      t.gleich(`${K[k]} hat Rolle`, C[k].state.actor.role, rolle);
    }
  });
  if (Object.keys(C).length < 7) return;
  const fremd = C.mitarbeit2.state.actor.id;
  const leser = ['mitarbeit', 'projektleitung', 'entwicklungsleitung'], verwalter = ['hr', 'administration'];
  await P.fall('RR-02', 'Jede Rolle liest das eigene Zeitkonto', 'R3', async (t) => {
    for (const k of Object.keys(rollen)) {
      const r = await C[k].get('/api/state');
      t.gleich(`${k}: GET /api/state`, r.status, 200);
      t.gleich(`${k}: angezeigte Person = angemeldete Person`, r.json?.person?.id, C[k].state.actor.id);
    }
    t.gleich('Mitarbeit sieht in der Personenauswahl nur sich selbst', C.mitarbeit.state.people.length, 1);
  });
  await P.fall('RR-03', 'Fremdes Personenjournal: nur HR und Administration', 'R3', async (t) => {
    for (const k of leser) t.gleich(`${k} liest Journal von ${K.mitarbeit2}`, (await C[k].get(`/api/state?person=${fremd}`)).status, 403);
    for (const k of verwalter) {
      const r = await C[k].get(`/api/state?person=${fremd}`);
      t.gleich(`${k} liest Journal von ${K.mitarbeit2}`, r.status, 200);
      t.gleich(`${k}: richtige Person geliefert`, r.json?.person?.id, fremd);
    }
  });
  await P.fall('RR-04', 'Projektstunden: Projektleitung nur zugewiesene, Entwicklungsleitung/Admin alle Projekte', 'R3', async (t) => {
    const monat = C.mitarbeit.state.month;
    for (const k of ['mitarbeit', 'hr']) t.gleich(`${k}: GET project-report`, (await C[k].get('/api/project-report?month=' + monat)).status, 403);
    const alle = C.administration.state.projects;
    for (const k of ['projektleitung', 'projektleitung2']) {
      const r = await C[k].get('/api/project-report?month=' + monat);
      t.gleich(`${k}: GET project-report`, r.status, 200);
      const soll = alle.filter((p) => p.leadId === C[k].state.actor.id).map((p) => p.id).sort().join(',');
      const ist = (r.json?.projekte ?? []).map((p) => p.id).sort().join(',');
      t.gleich(`${k}: sichtbare Projekte = zugewiesene Projekte`, ist, soll);
      t.gleich(`${k}: Gesamtsumme = Summe der sichtbaren Projekte`, r.json?.gesamt, (r.json?.projekte ?? []).reduce((a, p) => a + p.minuten, 0));
      const schluessel = new Set((r.json?.projekte ?? []).flatMap((p) => [...p.beteiligte].flatMap((b) => Object.keys(b))));
      t.gleich(`${k}: Beteiligte enthalten nur id, name, minuten (keine Absenzgründe/Löhne)`, [...schluessel].sort().join(','), schluessel.size ? 'id,minuten,name' : '');
    }
    for (const k of ['entwicklungsleitung', 'administration']) {
      const r = await C[k].get('/api/project-report?month=' + monat);
      t.gleich(`${k}: GET project-report`, r.status, 200);
      t.gleich(`${k}: alle Projekte sichtbar (auch ohne Buchungen)`, r.json?.projekte?.length, alle.length);
      t.gleich(`${k}: Gesamtsumme = Summe aller Projekte`, r.json?.gesamt, (r.json?.projekte ?? []).reduce((a, p) => a + p.minuten, 0));
    }
  });
  await P.fall('RR-05', 'HR-Stundenliste und Lohnblätter: nur HR und Administration', 'R3', async (t) => {
    const monat = C.mitarbeit.state.month;
    for (const k of leser) {
      t.gleich(`${k}: GET /api/hr/hours`, (await C[k].get('/api/hr/hours?month=' + monat)).status, 403);
      t.gleich(`${k}: GET fremdes Lohnblatt`, (await C[k].get(`/api/hr/slip/${fremd}?month=${monat}`)).status, 403);
      t.gleich(`${k}: PUT fremdes Lohnblatt`, (await C[k].raw('PUT', `/api/hr/slip/${fremd}?month=${monat}`, { arbeitgeber: 'X', modell: 'Ungültig' })).status, 403);
    }
    for (const k of verwalter) {
      const r = await C[k].get('/api/hr/hours?month=' + monat);
      t.gleich(`${k}: GET /api/hr/hours`, r.status, 200);
      t.pruefe(`${k}: Stundenliste enthält ${K.mitarbeit2}`, r.json?.some?.((x) => x.id === fremd), 'enthalten', r.json?.length + ' Zeilen');
      t.gleich(`${k}: GET fremdes Lohnblatt`, (await C[k].get(`/api/hr/slip/${fremd}?month=${monat}`)).status, 200);
    }
  });
  await P.fall('RR-06', 'Fremde Buchungen können weder geändert noch gelöscht werden', 'R3', async (t) => {
    const B = C.mitarbeit2; const { monat, s } = await arbeitsmonat(B, 1);
    if (!monat) t.blockiert('kein freier Tag bei ' + K.mitarbeit2);
    const tag = freieTage(s)[0]; const note = `${lauf}-RR6`;
    t.gleich('Eigentümerin bucht', (await B.raw('POST', '/api/entries', buchung(tag, '06:00', '07:00', 0, projektId(s), note))).status, 204);
    const vor = await B.stand(monat); const e = findeBuchung(vor, note);
    for (const k of ['mitarbeit', 'projektleitung', 'entwicklungsleitung', 'hr', 'administration']) {
      const p = await C[k].raw('PUT', `/api/entries/${e.id}`, buchung(tag, '06:00', '06:30', 0, projektId(s), 'manipuliert'));
      t.pruefe(`${k}: PUT fremde Buchung abgewiesen`, p.status === 403 || p.status === 400, '403 oder 400', `${p.status} ${p.json?.error ?? ''}`);
      const d = await C[k].raw('DELETE', `/api/entries/${e.id}`);
      t.pruefe(`${k}: DELETE fremde Buchung abgewiesen`, d.status === 403 || d.status === 400, '403 oder 400', `${d.status} ${d.json?.error ?? ''}`);
    }
    const nach = await B.stand(monat);
    t.gleich('Buchung der Eigentümerin unverändert', JSON.stringify(findeBuchung(nach, note)), JSON.stringify(e));
    t.gleich('Aufräumen', (await B.raw('DELETE', `/api/entries/${e.id}`)).status, 204);
  });
  await P.fall('RR-07', 'Verwaltungsfunktionen (Konten, Pensen, Projekte, Leitung) nur für Administration', 'R3', async (t) => {
    // Absichtlich ungültige Nutzdaten: Erlaubte Rolle erhält 400 (Validierung), fehlende Berechtigung 403. Es wird nichts angelegt.
    const aufrufe = [
      ['POST /api/people', 'POST', '/api/people', { name: '', login: '', password: '', role: 'X', start: 'x', opening: 0, minutes: null }],
      ['POST /api/projects', 'POST', '/api/projects', { name: '' }],
      ['PUT /api/projects/{id}/lead', 'PUT', `/api/projects/${C.administration.state.projects[0].id}/lead`, { personId: C.mitarbeit.state.actor.id }],
      ['POST /api/people/{id}/plan', 'POST', `/api/people/${fremd}/plan`, { since: '1999-01-01', minutes: [0, 0, 0, 0, 0, 0, 0] }],
    ];
    for (const [name, m, p, b] of aufrufe) {
      for (const k of ['mitarbeit', 'projektleitung', 'entwicklungsleitung', 'hr']) t.gleich(`${k}: ${name}`, (await C[k].raw(m, p, b)).status, 403);
      const r = await C.administration.raw(m, p, b);
      t.gleich(`administration: ${name} (berechtigt, Validierung greift)`, r.status, 400);
    }
    const nach = await C.administration.stand();
    t.gleich('Keine Konten angelegt', nach.people.length, C.administration.state.people.length);
    t.gleich('Keine Projekte angelegt/Leitungen unverändert', JSON.stringify(nach.projects), JSON.stringify(C.administration.state.projects));
  });
  await P.fall('RR-08', 'Abwesenheitsanträge: nur HR/Administration entscheiden, Person zieht eigenen Antrag zurück', 'R3', async (t) => {
    const B = C.mitarbeit2; const note = `${lauf}-RR8`;
    let r = await B.raw('POST', '/api/absences', { von: '2099-12-28', bis: '2099-12-29', kind: 'Ferien', note });
    if (r.status !== 204) t.blockiert('Antrag 2099-12-28 nicht möglich: ' + r.text);
    const a = (await B.stand()).absences.find((x) => x.note === note);
    for (const k of ['mitarbeit', 'projektleitung', 'entwicklungsleitung']) {
      t.gleich(`${k}: Antrag bewilligen`, (await C[k].raw('PUT', `/api/absences/${a.id}`, { status: 'Bewilligt' })).status, 403);
      t.gleich(`${k}: fremden Antrag zurückziehen`, (await C[k].raw('PUT', `/api/absences/${a.id}`, { status: 'Zurückgezogen' })).status, 403);
    }
    for (const k of verwalter) {
      r = await C[k].raw('PUT', `/api/absences/${a.id}`, { status: 'Widerrufen' });
      erwarteFehler(t, r, 400, ['Statuswechsel'], `${k}: unzulässiger Statuswechsel (berechtigt, fachlich abgewiesen)`);
    }
    t.gleich('Status weiterhin «Beantragt»', (await B.stand()).absences.find((x) => x.id === a.id)?.status, 'Beantragt');
    t.gleich('Antragstellerin zieht zurück', (await B.raw('PUT', `/api/absences/${a.id}`, { status: 'Zurückgezogen' })).status, 204);
    t.gleich('Status «Zurückgezogen»', (await B.stand()).absences.find((x) => x.id === a.id)?.status, 'Zurückgezogen');
  });
  await P.fall('RR-09', 'HR bearbeitet keine eigenen HR-Vorgänge (Antrag, Monatsabschluss, Lohnblatt)', 'R3', async (t) => {
    const H = C.hr; const ich = H.state.actor.id; const note = `${lauf}-RR9`;
    let r = await H.raw('POST', '/api/absences', { von: '2099-12-30', bis: '2099-12-30', kind: 'Ferien', note });
    t.gleich('HR beantragt eigene Abwesenheit', r.status, 204);
    const a = (await H.stand()).absences.find((x) => x.note === note);
    if (a) {
      t.gleich('HR bewilligt eigenen Antrag', (await H.raw('PUT', `/api/absences/${a.id}`, { status: 'Bewilligt' })).status, 403);
      r = await C.administration.raw('PUT', `/api/absences/${a.id}`, { status: 'Widerrufen' });
      t.gleich('Administration ist für HR-Antrag berechtigt (fachliche Abweisung 400 statt 403)', r.status, 400);
      t.gleich('HR zieht eigenen Antrag zurück', (await H.raw('PUT', `/api/absences/${a.id}`, { status: 'Zurückgezogen' })).status, 204);
    }
    t.gleich('HR schliesst eigenen Monat ab', (await H.raw('POST', `/api/people/${ich}/close`, { month: '2099-12', closed: true })).status, 403);
    const monat = H.state.month;
    r = await H.raw('PUT', `/api/hr/slip/${ich}?month=${monat}`, { arbeitgeber: 'Prüfung', modell: 'Ungültig', ansatz: 0, korrektur: 0, zulagen: 0, sozialbeitraege: 0, pensionskasse: 0, versicherung: 0, steuer: 0, weitere: 0, bemerkung: '', definitiv: false });
    t.pruefe('HR bearbeitet eigenes Lohnblatt → 403 erwartet (Pflichtenheft: eigene HR-Vorgänge durch Administration)', r.status === 403, '403', `${r.status} ${r.json?.error ?? ''}`);
    r = await H.raw('POST', `/api/hr/slip/${ich}/reopen?month=${monat}`, {});
    t.pruefe('HR öffnet eigenes Lohnblatt wieder → 403 erwartet', r.status === 403, '403', `${r.status} ${r.json?.error ?? ''}`);
    if (cfg.erweiterteSchreibtests) {
      // Nur lokal: Nachweis, dass das Speichern tatsächlich gelingt (schreibt einen Lohnblatt-Entwurf für das HR-Konto)
      const vm = vormonat(monat);
      r = await H.raw('PUT', `/api/hr/slip/${ich}?month=${vm}`, { arbeitgeber: 'Selbstbedienung', modell: 'Monatslohn', ansatz: 99999, korrektur: 0, zulagen: 0, sozialbeitraege: 0, pensionskasse: 0, versicherung: 0, steuer: 0, weitere: 0, bemerkung: lauf, definitiv: false });
      t.pruefe(`HR speichert gültigen Entwurf des eigenen Lohnblatts ${vm} → 403 erwartet`, r.status === 403, '403', `${r.status} ${r.json?.error ?? ''}`);
      const slip = (await H.get(`/api/hr/slip/${ich}?month=${vm}`)).json?.slip;
      t.pruefe('Kein selbst erstelltes Lohnblatt gespeichert', !slip || slip.eingabe?.bemerkung !== lauf, 'kein Lohnblatt', slip ? `Lohnblatt gespeichert: Grundlohn CHF ${slip.betrag?.basis}, erstellt von ${slip.erstelltVon}` : 'keines');
    }
  });
  await P.fall('RR-10', 'Ohne Anmeldung kein Zugriff', 'R3', async (t) => {
    const anon = new Client(env, '');
    for (const p of ['/api/state', '/api/hr/hours?month=2026-11', '/api/project-report?month=2026-11']) t.gleich(`GET ${p}`, (await anon.get(p)).status, 401);
    t.gleich('POST /api/entries', (await anon.raw('POST', '/api/entries', buchung('2026-11-02', '08:00', '09:00', 0, 1, ''))).status, 401);
  });
}

// ===========================================================================
// SI · Sitzung und Schutzmechanismen (Risiko R3, Q01/Q02)
// ===========================================================================
async function suiteSicherheit() {
  const M = await konto('mitarbeit');
  await P.fall('SI-01', 'Sitzungs-Cookie: HttpOnly, SameSite=Strict (bei HTTPS Secure)', 'R3', async (t) => {
    const c = new Client(env, K.mitarbeit); const r = await c.anmelden();
    const sc = r.setCookie || '';
    t.pruefe('HttpOnly', /httponly/i.test(sc), 'gesetzt', /httponly/i.test(sc) ? 'gesetzt' : 'fehlt');
    t.pruefe('SameSite=Strict', /samesite=strict/i.test(sc), 'gesetzt', /samesite=strict/i.test(sc) ? 'gesetzt' : 'fehlt');
    t.pruefe('Max-Age 12 h', /max-age=43200/i.test(sc), 'Max-Age=43200', (sc.match(/max-age=\d+/i) || ['fehlt'])[0]);
    if (env.https) t.pruefe('Secure (Zugriff über HTTPS)', /secure/i.test(sc), 'gesetzt', /secure/i.test(sc) ? 'gesetzt' : 'fehlt – App sieht hinter dem Proxy nur HTTP');
    await c.abmelden();
    t.gleich('Nach Abmelden kein Zugriff', (await c.get('/api/state')).status, 401);
  });
  await P.fall('SI-02', 'Schreibzugriffe nur mit X-Tempus-Kopfzeile und gleicher Herkunft', 'R3', async (t) => {
    const { monat, s } = await arbeitsmonat(M, 1); if (!monat) t.blockiert('kein freier Tag');
    const b = buchung(freieTage(s)[0], '06:00', '06:30', 0, projektId(s), `${lauf}-SI2`);
    t.gleich('Ohne Kopfzeile X-Tempus', (await M.raw('POST', '/api/entries', b, { ohneKopfzeile: true })).status, 403);
    t.gleich('Mit fremder Herkunft (Origin)', (await M.raw('POST', '/api/entries', b, { origin: 'https://angreifer.example' })).status, 403);
    t.pruefe('Keine Buchung entstanden', !findeBuchung(await M.stand(monat), b.note), 'keine', findeBuchung(await M.stand(monat), b.note) ? 'vorhanden' : 'keine');
  });
  await P.fall('SI-03', 'Sicherheitskopfzeilen: kein Browsercache für API, Einbettung gesperrt', 'R3', async (t) => {
    const r = await M.get('/api/state');
    t.gleich('Cache-Control', r.headers.get('cache-control'), 'no-store');
    t.gleich('X-Content-Type-Options', r.headers.get('x-content-type-options'), 'nosniff');
    t.pruefe("CSP frame-ancestors 'none'", (r.headers.get('content-security-policy') || '').includes("frame-ancestors 'none'"), "frame-ancestors 'none'", r.headers.get('content-security-policy'));
  });
  await P.fall('SI-04', 'Anmeldebegrenzung nach 10 Fehlversuchen (ohne bestehendes Konto)', 'R3', async (t) => {
    const c = new Client(env, `${lauf.toLowerCase()}.unbekannt`);
    const st = []; for (let i = 0; i < 10; i++) st.push((await c.anmelden('falsch-' + i)).status);
    t.gleich('Versuche 1–10 → 401', st.every((s) => s === 401), true);
    const r = await c.anmelden('falsch-11');
    erwarteFehler(t, r, 429, ['Anmeldeversuche'], '11. Versuch');
  });
  await P.fall('SI-05', 'Falsches Passwort: verständliche Meldung ohne Hinweis auf existierende Logins', 'R3', async (t) => {
    const a = await new Client(env, K.mitarbeit2).anmelden('ganz-falsches-passwort');
    const b = await new Client(env, `${lauf.toLowerCase()}.gibtesnicht`).anmelden('ganz-falsches-passwort');
    erwarteFehler(t, a, 401, ['Login oder Passwort'], 'Bestehender Login, falsches Passwort');
    t.gleich('Gleiche Meldung für unbekannten Login', b.json?.error, a.json?.error);
  });
}

// ===========================================================================
// AB · Abrechnung mit bestehender Teilzeitperson (Risiko R2), datenunabhängig über Differenzen
// ===========================================================================
function erwartetesSoll(state, bisTag) {
  // Unabhängige Nachrechnung von Soll/Gutschrift aus Wochenplan und bewilligten Abwesenheiten
  const plaene = [...state.plans].sort((a, b) => a.since.localeCompare(b.since));
  let soll = 0, gutschrift = 0, geplant = 0;
  for (const d of tageImMonat(state.month)) {
    if (d < state.person.start) continue;
    const plan = plaene.filter((p) => p.since <= d).at(-1);
    const minuten = plan ? plan.minutes.split(',').map(Number)[wochentag(d)] : 0;
    const abs = state.absences.find((a) => a.status === 'Bewilligt' && a.von <= d && a.bis >= d)?.kind;
    const s = abs === 'Unbezahlter Urlaub' || abs === 'Sabbatical' ? 0 : minuten;
    geplant += s;
    if (d <= bisTag) { soll += s; if (abs === 'Ferien' || abs === 'Krankheit') gutschrift += s; }
  }
  return { soll, gutschrift, geplant };
}
async function suiteAbrechnung() {
  const T = await konto('mitarbeit2'); const H = await konto('hr'); const E = await konto('entwicklungsleitung');
  const marker = `${lauf}-AB`;
  const { monat, s: s0 } = await arbeitsmonat(T, 2, { mitPlan: true });
  const tid = T.state.actor.id;
  const plan = s0 ? s0.plans.at(-1).minutes : '';
  let d1, d2, d3, pA, pB, basis, basisBericht, basisListe;
  await P.fall('AB-01', 'Teilzeit: Soll, Gutschrift, Monatsdifferenz und Saldo stimmen mit Nachrechnung überein', 'R2', async (t) => {
    if (!monat) t.blockiert('zu wenig freie Plantage');
    basis = s0; const ref = erwartetesSoll(s0, s0.today < `${monat}-32` ? s0.today : `${monat}-31`);
    t.notiz(`Person ${T.login}, Wochenplan ${plan} (${Math.round(plan.split(',').map(Number).reduce((a, b) => a + b, 0) / 24)} %), Monat ${monat}`);
    t.gleich('Soll bis Stichtag (nachgerechnet aus Wochenplan)', s0.summary.target, ref.soll);
    t.gleich('Bezahlte Gutschrift (nachgerechnet)', s0.summary.credit, ref.gutschrift);
    t.gleich('Monatsvorschau Soll ganzer Monat', s0.summary.planned, ref.geplant);
    const arbeit = s0.entries.filter((e) => e.day <= s0.today).reduce((a, e) => a + netto(e), 0);
    t.gleich('Arbeitszeit = Summe Nettominuten der Buchungen', s0.summary.actual, arbeit);
    t.gleich('Monatsdifferenz = Arbeit + Gutschrift − Soll', s0.summary.delta, arbeit + ref.gutschrift - ref.soll);
    t.gleich('Endsaldo = Vortrag + Monatsdifferenz', s0.summary.balance, s0.summary.carry + s0.summary.delta);
    const vm = vormonat(monat);
    if (vm >= T.state.actor.start.slice(0, 7)) {
      const v = await T.stand(vm);
      t.gleich(`Vortrag ${monat} = Endsaldo ${vm}`, s0.summary.carry, v.summary.balance);
    }
    const liste = (await H.get('/api/hr/hours?month=' + monat)).json?.find((x) => x.id === tid);
    t.gleich('HR-Stundenliste zeigt denselben Saldo wie das persönliche Zeitkonto', liste?.sum?.balance, s0.summary.balance);
  });
  await P.fall('AB-02', 'Projektsumme und Monatstotal nach Erfassung und Korrektur', 'R2', async (t) => {
    if (!basis) t.blockiert('AB-01 blockiert');
    const frei = freieTage(basis, { mitPlan: true }); d1 = frei[0]; d2 = frei[1];
    d3 = freieTage(basis, { mitPlan: false })[0];
    pA = projektId(basis, 0); pB = projektId(basis, 1);
    basisBericht = (await E.get('/api/project-report?month=' + monat)).json;
    const projMin = (b, pid, pers) => { const p = b.projekte.find((x) => x.id === pid); return pers ? (p.beteiligte.find((x) => x.id === pers)?.minuten ?? 0) : p.minuten; };
    t.gleich('Erfassung 08:00–12:30/30 auf Projekt A', (await T.raw('POST', '/api/entries', buchung(d1, '08:00', '12:30', 30, pA, marker + '-1'))).status, 204);
    let s = await T.stand(monat); let b = (await E.get('/api/project-report?month=' + monat)).json;
    t.gleich('Monatstotal +240', s.summary.actual - basis.summary.actual, 240);
    t.gleich('Projekt A Summe +240 (Entwicklungsleitung)', projMin(b, pA) - projMin(basisBericht, pA), 240);
    t.gleich('Projekt A Beitrag der Person +240', projMin(b, pA, tid) - projMin(basisBericht, pA, tid), 240);
    t.gleich('Gesamtsumme aller Projekte +240', b.gesamt - basisBericht.gesamt, 240);
    const id = findeBuchung(s, marker + '-1').id;
    t.gleich('Korrektur auf 08:00–11:00 ohne Pause', (await T.raw('PUT', `/api/entries/${id}`, buchung(d1, '08:00', '11:00', 0, pA, marker + '-1'))).status, 204);
    s = await T.stand(monat); b = (await E.get('/api/project-report?month=' + monat)).json;
    t.gleich('Monatstotal nach Korrektur +180', s.summary.actual - basis.summary.actual, 180);
    t.gleich('Projekt A nach Korrektur +180', projMin(b, pA) - projMin(basisBericht, pA), 180);
    t.gleich('Saldo nach Korrektur +180', s.summary.balance - basis.summary.balance, 180);
    t.gleich('Korrektur Projektwechsel A → B', (await T.raw('PUT', `/api/entries/${id}`, buchung(d1, '08:00', '11:00', 0, pB, marker + '-1'))).status, 204);
    b = (await E.get('/api/project-report?month=' + monat)).json; s = await T.stand(monat);
    t.gleich('Projekt A wieder auf Ausgangswert', projMin(b, pA) - projMin(basisBericht, pA), 0);
    t.gleich('Projekt B +180', projMin(b, pB) - projMin(basisBericht, pB), 180);
    t.gleich('Gesamtsumme +180 (unverändert durch Projektwechsel)', b.gesamt - basisBericht.gesamt, 180);
    t.gleich('Monatstotal unverändert +180', s.summary.actual - basis.summary.actual, 180);
    const liste = (await H.get('/api/hr/hours?month=' + monat)).json.find((x) => x.id === tid);
    t.gleich('HR-Stundenliste Arbeit = persönliches Monatstotal', liste.sum.actual, s.summary.actual);
  });
  await P.fall('AB-03', 'Teilzeit: Arbeit an planfreiem Tag erhöht den Gleitzeitsaldo', 'R2', async (t) => {
    if (!d3) t.blockiert('kein planfreier vergangener Tag ohne Buchung im Monat');
    const vor = await T.stand(monat);
    t.gleich('Buchung 08:00–10:00 an planfreiem Tag ' + d3, (await T.raw('POST', '/api/entries', buchung(d3, '08:00', '10:00', 0, pA, marker + '-3'))).status, 204);
    const s = await T.stand(monat);
    t.gleich('Soll des Tages', tagZeile(s, d3).soll, 0);
    t.gleich('Tagesdifferenz +120', tagZeile(s, d3).delta, 120);
    t.gleich('Saldo +120', s.summary.balance - vor.summary.balance, 120);
    t.gleich('Soll unverändert', s.summary.target, vor.summary.target);
  });
  const absenzFall = async (id, titel, art, erwartet) => P.fall(id, titel, 'R2', async (t) => {
    if (!d2) t.blockiert('kein zweiter freier Plantag');
    const vor = await T.stand(monat); const planTag = tagZeile(vor, d2).plan; const note = `${marker}-${id}`;
    t.notiz(`Tag ${d2}, Tagesplan ${planTag} min, Art ${art}`);
    t.gleich('Antrag gestellt', (await T.raw('POST', '/api/absences', { von: d2, bis: d2, kind: art, note })).status, 204);
    let s = await T.stand(monat); const a = s.absences.find((x) => x.note === note);
    t.gleich('Beantragte (nicht bewilligte) Abwesenheit verändert den Saldo nicht', s.summary.balance, vor.summary.balance);
    t.gleich('HR bewilligt', (await H.raw('PUT', `/api/absences/${a.id}`, { status: 'Bewilligt' })).status, 204);
    s = await T.stand(monat); const z = tagZeile(s, d2);
    t.gleich('Tageszeile Art', z.kind, art);
    t.gleich('Tages-Soll', z.soll, erwartet.soll(planTag));
    t.gleich('Tages-Gutschrift', z.gutschrift, erwartet.gutschrift(planTag));
    t.gleich('Tagesdifferenz', z.delta, erwartet.gutschrift(planTag) - erwartet.soll(planTag));
    t.gleich('Saldoveränderung', s.summary.balance - vor.summary.balance, erwartet.gutschrift(planTag) - erwartet.soll(planTag) + planTag);
    if (erwartet.unbezahlt) {
      const l = (await H.get('/api/hr/hours?month=' + monat)).json.find((x) => x.id === tid);
      t.gleich('HR-Stundenliste: unbezahlte Minuten', l.unpaid, planTag);
    }
    t.gleich('HR widerruft (Aufräumen)', (await H.raw('PUT', `/api/absences/${a.id}`, { status: 'Widerrufen' })).status, 204);
    s = await T.stand(monat);
    t.gleich('Nach Widerruf Saldo wie vorher', s.summary.balance, vor.summary.balance);
  });
  await absenzFall('AB-04', 'Monatsabrechnung mit Ferien: Gutschrift = Tagesplan, Differenz 0', 'Ferien', { soll: (p) => p, gutschrift: (p) => p });
  await absenzFall('AB-05', 'Monatsabrechnung mit Krankheit: Gutschrift = Tagesplan', 'Krankheit', { soll: (p) => p, gutschrift: (p) => p });
  await absenzFall('AB-06', 'Gleitzeitabbau: Soll bleibt, keine Gutschrift (Differenz −Tagesplan)', 'Gleitzeitabbau', { soll: (p) => p, gutschrift: () => 0 });
  await absenzFall('AB-07', 'Unbezahlter Urlaub: Soll 0, unbezahlte Stunden in HR-Liste', 'Unbezahlter Urlaub', { soll: () => 0, gutschrift: () => 0, unbezahlt: true });
  await P.fall('AB-08', 'Bewilligung bei bestehender Arbeitsbuchung im Zeitraum wird verhindert', 'R2', async (t) => {
    if (!d1) t.blockiert('AB-02 blockiert');
    const note = `${marker}-AB8`;
    t.gleich('Antrag auf gebuchten Tag', (await T.raw('POST', '/api/absences', { von: d1, bis: d1, kind: 'Ferien', note })).status, 204);
    const a = (await T.stand(monat)).absences.find((x) => x.note === note);
    erwarteFehler(t, await H.raw('PUT', `/api/absences/${a.id}`, { status: 'Bewilligt' }), 400, ['Arbeitsbuchungen'], 'Bewilligung');
    t.gleich('Antrag zurückziehen (Aufräumen)', (await T.raw('PUT', `/api/absences/${a.id}`, { status: 'Zurückgezogen' })).status, 204);
  });
  await P.fall('AB-09', 'Aufräumen: Ausgangszustand der Abrechnung wiederhergestellt', 'R2', async (t) => {
    if (!basis) t.blockiert('kein Ausgangszustand');
    await loescheMarkierte(T, monat, marker);
    const s = await T.stand(monat); const b = (await E.get('/api/project-report?month=' + monat)).json;
    t.gleich('Saldo wie vor dem Test', s.summary.balance, basis.summary.balance);
    t.gleich('Gesamtsumme Projekte wie vor dem Test', b.gesamt, basisBericht?.gesamt);
  });
}

// ===========================================================================
// AS · Abrechnungsszenario mit eigener Testperson (nur bei erlaubter Kontoanlage)
// ===========================================================================
async function suiteAbrechnungSzenario() {
  if (!cfg.kontoanlageErlaubt) { console.log('AS übersprungen: Kontoanlage in dieser Umgebung nicht freigegeben.'); return; }
  const A = await konto('administration'); const H = await konto('hr'); const E = await konto('entwicklungsleitung'); const PL = await konto('projektleitung');
  const heute = A.state.today; const monat = vormonat(heute.slice(0, 7)); const start = `${monat}-01`;
  const wochenplan = [480, 480, 0, 480, 0, 0, 0]; // Mo, Di, Do à 8 h = 24 h = 60 %
  const login = `autotest.tz.${lauf.slice(-8).toLowerCase()}`; const pw = 'Pw-' + zufall(10);
  const tage = tageImMonat(monat); const plantage = tage.filter((d) => wochenplan[wochentag(d)] > 0); const planfrei = tage.filter((d) => wochentag(d) === 2);
  const pidKP = A.state.projects.find((p) => p.leadId === PL.state.actor.id)?.id ?? A.state.projects[0].id;
  const pidB = A.state.projects.find((p) => p.id !== pidKP).id;
  // Szenario: 3 Buchungen, Ferien über 2 Plantage, Gleitzeitabbau, unbezahlter Urlaub, Krankheit
  const ferienVon = plantage[2], ferienBis = plantage[3], gleit = plantage[4], unbez = plantage[5], krank = plantage[6];
  const ferienPlan = tage.filter((d) => d >= ferienVon && d <= ferienBis).reduce((a, d) => a + wochenplan[wochentag(d)], 0);
  const sollErw = plantage.length * 480 - 480; const gutErw = ferienPlan + 480; const arbeitErw = 480 + 570 + 120;
  let P1, pid, eintragB;
  await P.fall('AS-01', `Testperson 60 % anlegen (Eintritt ${start}, Wochenplan Mo/Di/Do 8 h)`, 'R2', async (t) => {
    const r = await A.raw('POST', '/api/people', { name: 'Autotest Teilzeit ' + lauf.slice(-6), login, password: pw, role: 'Mitarbeit', start, opening: 0, minutes: wochenplan });
    t.gleich('Konto angelegt', r.status, 204);
    P1 = new Client(env, login); t.gleich('Anmeldung Testperson', (await P1.anmelden(pw)).status, 204);
    P1.state = await P1.stand(monat); pid = P1.state.actor.id;
    t.gleich('Eintritt', P1.state.actor.start, start); t.gleich('Anfangssaldo', P1.state.actor.opening, 0);
  });
  if (!P1?.cookie) return;
  await P.fall('AS-02', `Monatsabrechnung ${monat} mit Teilzeit, Ferien, Krankheit, Gleitzeitabbau und unbezahltem Urlaub (nachgerechnete Sollwerte)`, 'R2', async (t) => {
    t.notiz(`Plantage im Monat: ${plantage.length} × 480 min; Ferien ${ferienVon}–${ferienBis} (${ferienPlan} min Plan), Krankheit ${krank}, Gleitzeitabbau ${gleit}, unbezahlt ${unbez}`);
    t.notiz(`Erwartet: Soll ${sollErw} (${fmtMin(sollErw)}), Gutschrift ${gutErw} (${fmtMin(gutErw)}), Arbeit ${arbeitErw} (${fmtMin(arbeitErw)}), Differenz ${arbeitErw + gutErw - sollErw} (${fmtMin(arbeitErw + gutErw - sollErw)})`);
    const ok = [];
    ok.push((await P1.raw('POST', '/api/entries', buchung(plantage[0], '08:00', '17:00', 60, pidKP, 'AS Tag 1'))).status);
    ok.push((await P1.raw('POST', '/api/entries', buchung(plantage[1], '08:00', '18:00', 30, pidKP, 'AS Tag 2'))).status);
    ok.push((await P1.raw('POST', '/api/entries', buchung(planfrei[0], '08:00', '10:00', 0, pidB, 'AS planfrei'))).status);
    for (const [von, bis, kind] of [[ferienVon, ferienBis, 'Ferien'], [krank, krank, 'Krankheit'], [gleit, gleit, 'Gleitzeitabbau'], [unbez, unbez, 'Unbezahlter Urlaub']])
      ok.push((await P1.raw('POST', '/api/absences', { von, bis, kind, note: 'AS' })).status);
    t.gleich('Alle Buchungen/Anträge angenommen', ok.every((s) => s === 204), true);
    for (const a of (await P1.stand(monat)).absences) ok.push((await H.raw('PUT', `/api/absences/${a.id}`, { status: 'Bewilligt' })).status);
    t.gleich('HR bewilligt alle 4 Anträge', ok.slice(7).filter((s) => s === 204).length, 4);
    const s = await P1.stand(monat);
    t.gleich('Vortrag', s.summary.carry, 0);
    t.gleich('Arbeitszeit', s.summary.actual, arbeitErw);
    t.gleich('Bezahlte Gutschrift (Ferien + Krankheit)', s.summary.credit, gutErw);
    t.gleich('Soll (unbezahlter Tag = 0)', s.summary.target, sollErw);
    t.gleich('Monatsdifferenz', s.summary.delta, arbeitErw + gutErw - sollErw);
    t.gleich('Endsaldo', s.summary.balance, arbeitErw + gutErw - sollErw);
    t.gleich('Gleitzeitabbau-Tag: Differenz −480', tagZeile(s, gleit).delta, -480);
    t.gleich('Ferientag: Differenz 0', tagZeile(s, ferienVon).delta, 0);
    const l = (await H.get('/api/hr/hours?month=' + monat)).json.find((x) => x.id === pid);
    t.gleich('HR-Stundenliste: unbezahlte Minuten', l?.unpaid, 480);
    t.gleich('HR-Stundenliste: Saldo', l?.sum?.balance, arbeitErw + gutErw - sollErw);
    t.gleich('HR-Stundenliste: Status offen', l?.closed, false);
    t.gleich('Folgemonat übernimmt Endsaldo als Vortrag', (await P1.stand(heute.slice(0, 7))).summary.carry, arbeitErw + gutErw - sollErw);
  });
  await P.fall('AS-03', 'Nachträgliche Korrektur: Projektsumme (Projektleitung/Entwicklungsleitung) und Monatstotal', 'R2', async (t) => {
    const r0 = (await E.get('/api/project-report?month=' + monat)).json; const pl0 = (await PL.get('/api/project-report?month=' + monat)).json;
    eintragB = (await P1.stand(monat)).entries.find((e) => e.note === 'AS Tag 2');
    t.gleich('Korrektur Tag 2 auf 08:00–16:30/30 (480 statt 570)', (await P1.raw('PUT', `/api/entries/${eintragB.id}`, buchung(plantage[1], '08:00', '16:30', 30, pidKP, 'AS Tag 2'))).status, 204);
    const s = await P1.stand(monat); const r1 = (await E.get('/api/project-report?month=' + monat)).json; const pl1 = (await PL.get('/api/project-report?month=' + monat)).json;
    const beitrag = (b) => b.projekte.find((p) => p.id === pidKP)?.beteiligte.find((x) => x.id === pid)?.minuten;
    t.gleich('Monatstotal nach Korrektur', s.summary.actual, arbeitErw - 90);
    t.gleich('Beitrag Person im Projekt (Entwicklungsleitung)', beitrag(r1), 960);
    t.gleich('Projektsumme −90', r1.projekte.find((p) => p.id === pidKP).minuten - r0.projekte.find((p) => p.id === pidKP).minuten, -90);
    t.gleich('Gesamtsumme −90', r1.gesamt - r0.gesamt, -90);
    t.gleich('Projektleitung sieht denselben Beitrag', beitrag(pl1), 960);
    t.gleich('Projektleitung: Projektsumme −90', pl1.gesamt - pl0.gesamt, -90);
  });
  const arbeitNach = arbeitErw - 90;
  const minLohn = arbeitNach + gutErw;
  await P.fall('AS-04', 'Monatsabschluss sperrt Korrekturen, gespeicherte Daten bleiben erhalten', 'R2', async (t) => {
    erwarteFehler(t, await H.raw('POST', `/api/people/${pid}/close`, { month: heute.slice(0, 7), closed: true }), 400, ['vergangene'], 'Abschluss laufender Monat');
    t.gleich('HR schliesst Monat ab', (await H.raw('POST', `/api/people/${pid}/close`, { month: monat, closed: true })).status, 204);
    const vor = await P1.stand(monat);
    t.gleich('Status abgeschlossen', vor.closed, true);
    erwarteFehler(t, await P1.raw('PUT', `/api/entries/${eintragB.id}`, buchung(plantage[1], '08:00', '12:00', 0, pidKP, 'x')), 400, ['abgeschlossenen Monat'], 'Korrektur im abgeschlossenen Monat');
    erwarteFehler(t, await P1.raw('DELETE', `/api/entries/${eintragB.id}`), 400, ['abgeschlossenen Monat'], 'Löschen im abgeschlossenen Monat');
    erwarteFehler(t, await P1.raw('POST', '/api/entries', buchung(planfrei[1], '08:00', '09:00', 0, pidKP, 'x')), 400, ['abgeschlossenen Monat'], 'Neue Buchung im abgeschlossenen Monat');
    t.gleich('Daten unverändert', schnappschuss(await P1.stand(monat)), schnappschuss(vor));
  });
  await P.fall('AS-05', `Lohnblatt Stundenlohn CHF 30.00 auf ${minLohn} min (Arbeit + bezahlte Gutschrift), Zulage 20, Abzüge 35`, 'R2', async (t) => {
    const basisErw = Math.round(30 * minLohn / 60 * 100) / 100; const bruttoErw = basisErw + 20; const nettoErw = bruttoErw - 35;
    t.notiz(`Erwartet: Grundlohn ${basisErw.toFixed(2)}, Brutto ${bruttoErw.toFixed(2)}, Netto ${nettoErw.toFixed(2)}`);
    const lohn = { arbeitgeber: 'Engineering AG', modell: 'Stundenlohn', ansatz: 30, korrektur: 0, zulagen: 20, sozialbeitraege: 10, pensionskasse: 10, versicherung: 5, steuer: 5, weitere: 5, bemerkung: lauf, definitiv: true };
    erwarteFehler(t, await H.raw('PUT', `/api/hr/slip/${pid}?month=${monat}`, { ...lohn, zulagen: 20.555 }), 400, ['zwei Dezimalstellen'], 'Betrag mit 3 Dezimalstellen');
    erwarteFehler(t, await H.raw('PUT', `/api/hr/slip/${pid}?month=${monat}`, { ...lohn, weitere: 5000 }), 400, ['übersteigen'], 'Abzüge > Brutto');
    t.gleich('Definitiv speichern', (await H.raw('PUT', `/api/hr/slip/${pid}?month=${monat}`, lohn)).status, 204);
    const slip = (await H.get(`/api/hr/slip/${pid}?month=${monat}`)).json?.slip;
    t.gleich('Minuten', slip?.betrag?.minuten, minLohn);
    t.gleich('Grundlohn', slip?.betrag?.basis, basisErw);
    t.gleich('Brutto', slip?.betrag?.brutto, bruttoErw);
    t.gleich('Abzüge', slip?.betrag?.abzuege, 35);
    t.gleich('Netto', slip?.betrag?.netto, nettoErw);
    t.gleich('Bearbeitende Person', slip?.erstelltVon, H.state.actor.name);
    erwarteFehler(t, await H.raw('PUT', `/api/hr/slip/${pid}?month=${monat}`, { ...lohn, ansatz: 31 }), 400, ['wieder öffnen'], 'Definitives Lohnblatt überschreiben');
    erwarteFehler(t, await H.raw('POST', `/api/people/${pid}/close`, { month: monat, closed: false }), 400, ['Lohnblatt'], 'Monat öffnen trotz definitivem Lohnblatt');
  });
  await P.fall('AS-06', 'Wiederöffnung: Lohnblatt → Zeitmonat → Korrektur wieder möglich', 'R2', async (t) => {
    t.gleich('Lohnblatt wieder öffnen', (await H.raw('POST', `/api/hr/slip/${pid}/reopen?month=${monat}`, {})).status, 204);
    t.gleich('Zeitmonat wieder öffnen', (await H.raw('POST', `/api/people/${pid}/close`, { month: monat, closed: false })).status, 204);
    t.gleich('Korrektur wieder möglich', (await P1.raw('PUT', `/api/entries/${eintragB.id}`, buchung(plantage[1], '08:00', '17:00', 30, pidKP, 'AS Tag 2'))).status, 204);
    t.gleich('Monatstotal nach erneuter Korrektur', (await P1.stand(monat)).summary.actual, arbeitNach + 30);
    t.gleich('Entwurf Monatslohn CHF 5000 speichern', (await H.raw('PUT', `/api/hr/slip/${pid}?month=${monat}`, { arbeitgeber: 'Engineering AG', modell: 'Monatslohn', ansatz: 5000, korrektur: -250.5, zulagen: 0, sozialbeitraege: 0, pensionskasse: 0, versicherung: 0, steuer: 0, weitere: 0, bemerkung: '', definitiv: false })).status, 204);
    const slip = (await H.get(`/api/hr/slip/${pid}?month=${monat}`)).json?.slip;
    t.gleich('Monatslohn: Grundlohn = Betrag', slip?.betrag?.basis, 5000); t.gleich('Monatslohn: Brutto mit negativer Korrektur', slip?.betrag?.brutto, 4749.5);
    t.gleich('Entwurf rechnet aktuelle Stunden neu', slip?.betrag?.minuten, arbeitNach + 30 + gutErw);
    const audit = (await H.stand(monat, pid)).audit.map((a) => a.action).join(' | ');
    t.pruefe('Änderungsprotokoll enthält Abschluss, Lohnblatt und Wiederöffnung', /abgeschlossen/.test(audit) && /definitiv gespeichert/.test(audit) && /wieder geöffnet/.test(audit), 'alle Vorgänge', audit.slice(0, 300));
  });
  await P.fall('SI-06', 'Passwortwechsel: Validierung und Ungültigkeit bestehender Sitzungen', 'R3', async (t) => {
    const zweite = new Client(env, login); await zweite.anmelden(pw);
    erwarteFehler(t, await P1.raw('POST', '/api/password', { old: 'falsch', newPassword: 'NeuesPasswort-123' }), 400, ['Bisheriges Passwort'], 'Falsches altes Passwort');
    erwarteFehler(t, await P1.raw('POST', '/api/password', { old: pw, newPassword: 'kurz' }), 400, ['10 bis 128'], 'Zu kurzes neues Passwort');
    const neu = 'Pw-neu-' + zufall(8);
    t.gleich('Gültiger Wechsel', (await P1.raw('POST', '/api/password', { old: pw, newPassword: neu })).status, 204);
    t.gleich('Bisherige Sitzung 1 ungültig', (await P1.get('/api/state')).status, 401);
    t.gleich('Bisherige Sitzung 2 ungültig', (await zweite.get('/api/state')).status, 401);
    t.gleich('Altes Passwort abgewiesen', (await new Client(env, login).anmelden(pw)).status, 401);
    t.gleich('Neues Passwort angenommen', (await new Client(env, login).anmelden(neu)).status, 204);
  });
  if (cfg.erweiterteSchreibtests) await P.fall('RR-11', 'Leitungswechsel wirkt sofort auf Projektberichte (F16)', 'R3', async (t) => {
    const PL2 = await konto('projektleitung2'); const proj = A.state.projects.find((p) => p.leadId === PL.state.actor.id);
    t.gleich('Admin weist Projekt der zweiten Projektleitung zu', (await A.raw('PUT', `/api/projects/${proj.id}/lead`, { personId: PL2.state.actor.id })).status, 204);
    t.pruefe('Zweite Projektleitung sieht Projekt (auch Vormonat)', (await PL2.get('/api/project-report?month=' + monat)).json.projekte.some((p) => p.id === proj.id), 'sichtbar', '');
    t.pruefe('Bisherige Projektleitung sieht Projekt nicht mehr', !(await PL.get('/api/project-report?month=' + monat)).json.projekte.some((p) => p.id === proj.id), 'nicht sichtbar', '');
    t.gleich('Zurücksetzen auf ursprüngliche Leitung', (await A.raw('PUT', `/api/projects/${proj.id}/lead`, { personId: PL.state.actor.id })).status, 204);
  });
}

// ===========================================================================
// LP · Gleichzeitige Nutzung, Antwortzeiten, Stabilität (Risiko R5)
// ===========================================================================
async function suiteLast() {
  const soll = cfg.lastSoll;
  const anzahl = Math.min(Number(args.benutzer || cfg.lastBenutzer), cfg.lastKonten.length);
  const runden = Number(args.runden || cfg.lastRunden);
  const marker = `${lauf}-LP`;
  const nutzer = cfg.lastKonten.slice(0, anzahl).map((l) => new Client(env, l));
  const mess = { login: [], lesen: [], schreiben: [], bericht: [] }; const fehler = []; let tag, monat;
  await P.fall('LP-01', `${anzahl} Personen melden sich gleichzeitig an und buchen je ${runden}× parallel (Lesen/Schreiben/Kontrolle)`, 'R5', async (t) => {
    const logins = await Promise.all(nutzer.map((c) => c.anmelden()));
    logins.forEach((r, i) => { mess.login.push(r.ms); if (r.status !== 204) fehler.push(`Login ${nutzer[i].login}: ${r.status}`); });
    const aktiv = nutzer.filter((c) => c.cookie);
    t.gleich('Alle Anmeldungen erfolgreich', aktiv.length, anzahl);
    const s0 = await aktiv[0].stand(); monat = s0.today.slice(0, 7);
    tag = s0.days.filter((z) => z.day < s0.today).map((z) => z.day).at(-1);
    if (!tag) { monat = vormonat(monat); tag = `${monat}-28`; }
    t.notiz(`Testtag ${tag}, Zeitfenster 00:00–${hhmm(runden * 15)}, Monat ${monat}`);
    // Vorbedingung: Zeitfenster bei allen Personen frei
    const vor = await Promise.all(aktiv.map((c) => c.stand(monat)));
    const belegt = aktiv.filter((c, i) => vor[i].closed || vor[i].entries.some((e) => e.day === tag && e.fromMin < runden * 15) || blockierendeAbsenz(vor[i], tag) && vor[i].absences.some((a) => a.status === 'Bewilligt' && a.von <= tag && a.bis >= tag));
    if (belegt.length) t.notiz('Zeitfenster belegt bei: ' + belegt.map((c) => c.login).join(', '));
    const frei = aktiv.filter((c) => !belegt.includes(c));
    const H = await konto('hr'); const EL = await konto('entwicklungsleitung');
    const t0 = performance.now();
    for (let r = 0; r < runden; r++) {
      const extra = [H.get('/api/hr/hours?month=' + monat).then((x) => { mess.bericht.push(x.ms); if (x.status !== 200) fehler.push('HR-Liste ' + x.status); }),
        EL.get('/api/project-report?month=' + monat).then((x) => { mess.bericht.push(x.ms); if (x.status !== 200) fehler.push('Projektbericht ' + x.status); })];
      await Promise.all([...extra, ...frei.map(async (c) => {
        const a = await c.get('/api/state?month=' + monat); mess.lesen.push(a.ms); if (a.status !== 200) fehler.push(`${c.login} lesen ${a.status}`);
        const w = await c.raw('POST', '/api/entries', buchung(tag, hhmm(r * 15), hhmm(r * 15 + 10), 0, a.json?.projects?.[0]?.id ?? 1, `${marker}-${r}`));
        mess.schreiben.push(w.ms); if (w.status !== 204) fehler.push(`${c.login} schreiben R${r}: ${w.status} ${w.json?.error ?? w.text}`);
        const k = await c.get('/api/state?month=' + monat); mess.lesen.push(k.ms);
        if (k.status !== 200 || !k.json.entries.some((e) => e.note === `${marker}-${r}`)) fehler.push(`${c.login} Kontrolle R${r}: Buchung fehlt`);
      })]);
    }
    const dauer = performance.now() - t0;
    const alle = [...mess.login, ...mess.lesen, ...mess.schreiben, ...mess.bericht];
    const zeile = (n, w) => `${n}: n=${w.length}, Median ${Math.round(perzentil(w, 50))} ms, p95 ${Math.round(perzentil(w, 95))} ms, max ${Math.round(Math.max(...w))} ms`;
    for (const [n, w] of Object.entries(mess)) t.notiz(zeile(n, w));
    t.notiz(`Gesamtdauer Lastphase ${Math.round(dauer)} ms, ${Math.round((frei.length * runden * 3 + runden * 2) / (dauer / 1000))} Anfragen/s`);
    t.pruefe(`Anmeldung p95 ≤ ${soll.loginP95} ms`, perzentil(mess.login, 95) <= soll.loginP95, `≤ ${soll.loginP95}`, Math.round(perzentil(mess.login, 95)));
    t.pruefe(`Lesen p95 ≤ ${soll.lesenP95} ms`, perzentil(mess.lesen, 95) <= soll.lesenP95, `≤ ${soll.lesenP95}`, Math.round(perzentil(mess.lesen, 95)));
    t.pruefe(`Schreiben p95 ≤ ${soll.schreibenP95} ms`, perzentil(mess.schreiben, 95) <= soll.schreibenP95, `≤ ${soll.schreibenP95}`, Math.round(perzentil(mess.schreiben, 95)));
    t.pruefe(`Auswertungen (HR-Liste, Projektbericht) p95 ≤ ${soll.berichtP95} ms`, perzentil(mess.bericht, 95) <= soll.berichtP95, `≤ ${soll.berichtP95}`, Math.round(perzentil(mess.bericht, 95)));
    t.pruefe(`Keine Einzelanfrage über ${soll.max} ms`, Math.max(...alle) <= soll.max, `≤ ${soll.max}`, Math.round(Math.max(...alle)));
    t.gleich('Fehler/Abbrüche (Status ≠ 2xx, Netzwerkfehler, fehlende Buchungen)', fehler.length, 0);
    if (fehler.length) t.notiz('Fehler: ' + fehler.slice(0, 15).join(' | '));
    // Datenverlust prüfen
    const nach = await Promise.all(frei.map((c) => c.stand(monat)));
    const fehlend = nach.reduce((a, s) => a + (runden - s.entries.filter((e) => e.note.startsWith(marker)).length), 0);
    t.gleich('Kein Datenverlust: alle bestätigten Buchungen gespeichert', fehlend, 0);
    t.gleich('Gespeicherte Lastbuchungen gesamt', nach.reduce((a, s) => a + s.entries.filter((e) => e.note.startsWith(marker)).length, 0), frei.length * runden);
  });
  await P.fall('LP-02', 'Zeitgleiche überlappende Buchungen derselben Person: höchstens eine bleibt bestehen', 'R5', async (t) => {
    const c = nutzer.find((x) => x.cookie); if (!c || !tag) t.blockiert('LP-01 ohne angemeldete Person');
    const pid = (await c.stand()).projects[0].id;
    const res = await Promise.all(Array.from({ length: 10 }, (_, i) => c.raw('POST', '/api/entries', buchung(tag, '20:00', '21:00', i, pid, `${marker}-race-${i}`))));
    const ok = res.filter((r) => r.status === 204).length;
    t.gleich('Genau eine Anfrage erfolgreich', ok, 1);
    t.gleich('Übrige mit Meldung «überschneidet» abgewiesen', res.filter((r) => r.status === 400 && /überschneidet/.test(r.json?.error ?? '')).length, 9);
    const s = await c.stand(monat);
    t.gleich('Genau eine Buchung im Intervall gespeichert', s.entries.filter((e) => e.day === tag && e.fromMin < 1260 && e.toMin > 1200).length, 1);
  });
  await P.fall('LP-03', 'Aufräumen nach Last: alle Testbuchungen entfernt, keine Restdaten', 'R5', async (t) => {
    // Nacheinander statt parallel: das Aufräumen soll nicht selbst unter Last scheitern.
    let n = 0, rest = 0;
    for (const c of nutzer.filter((x) => x.cookie)) n += await loescheMarkierte(c, monat, marker);
    t.notiz(`${n} Testbuchungen gelöscht (nacheinander, mit Wiederholung bei Netzwerkfehlern)`);
    for (const c of nutzer.filter((x) => x.cookie)) rest += (await mitWiederholung(() => c.stand(monat))).entries.filter((e) => e.note.startsWith(marker)).length;
    t.gleich('Verbleibende Testbuchungen', rest, 0);
  });
}

// Restdatenkontrolle: meldet sich nacheinander mit allen Test- und Lastkonten an und entfernt
// verbliebene Testbuchungen früherer Läufe (Notiz beginnt mit «AT<Zeitstempel>-<Zufall>-»).
// Andere Buchungen werden nicht verändert.
async function suiteRestdaten() {
  const muster = /^AT\d{12}-[0-9a-f]+-(ZE|FE|AB|LP|RR|SI|AS)/;
  const logins = [...new Set([...Object.values(K), ...cfg.lastKonten])];
  await P.fall('RD-01', `Restdatenkontrolle: ${logins.length} Konten ohne Testbuchungen früherer Läufe`, 'R1', async (t) => {
    const s0 = await (await konto('mitarbeit')).stand(); const monate = [vormonat(s0.today.slice(0, 7)), s0.today.slice(0, 7)];
    let gefunden = 0, geloescht = 0, rest = 0; const ohneAnmeldung = [];
    for (const login of logins) {
      const c = new Client(env, login);
      const a = await mitWiederholung(async () => { const r = await c.anmelden(); if (r.status === 0) throw new Error('Netzwerk'); return r; });
      if (a.status !== 204) { ohneAnmeldung.push(`${login}: ${a.status}`); continue; }
      for (const m of monate) {
        const s = await mitWiederholung(() => c.stand(m));
        for (const e of s.entries.filter((e) => muster.test(e.note ?? ''))) {
          gefunden++; t.notiz(`${login}: ${e.day} ${hhmm(e.fromMin)}–${hhmm(e.toMin)} «${e.note}»`);
          const r = await c.raw('DELETE', `/api/entries/${e.id}`); if (r.status === 204) geloescht++;
        }
        rest += (await mitWiederholung(() => c.stand(m))).entries.filter((e) => muster.test(e.note ?? '')).length;
      }
      await c.abmelden();
    }
    t.notiz(`Monate ${monate.join(', ')}; gefunden ${gefunden}, gelöscht ${geloescht}`);
    if (ohneAnmeldung.length) t.notiz('Nicht anmeldbar: ' + ohneAnmeldung.join(', '));
    t.gleich('Alle Konten geprüft', ohneAnmeldung.length, 0);
    t.gleich('Verbleibende Testbuchungen', rest, 0);
  });
}

// ===========================================================================
const info = await versionErfassen();
console.log(`Tempus-API-Tests · Lauf ${lauf} · ${info.umgebung} · ${info.baseUrl}`);
if (aktiv('ze')) await suiteZeiterfassung();
if (aktiv('fe')) await suiteFehleingaben();
if (aktiv('rr')) await suiteRollen();
if (aktiv('si')) await suiteSicherheit();
if (aktiv('ab')) await suiteAbrechnung();
if (aktiv('as')) await suiteAbrechnungSzenario();
if (aktiv('lp')) await suiteLast();
if (suiten.includes('rest')) await suiteRestdaten();
info.ende = new Date().toISOString();

// Ergebnisse schreiben --------------------------------------------------------
const zaehl = (s) => P.faelle.filter((f) => f.status === s).length;
const jetzt = new Date(); const zwei = (n) => String(n).padStart(2, '0');
const zeitstempel = `${jetzt.getFullYear()}-${zwei(jetzt.getMonth() + 1)}-${zwei(jetzt.getDate())}_${zwei(jetzt.getHours())}${zwei(jetzt.getMinutes())}`;
const ordner = join(hier, '..', '..', 'Ergebnisse', `${zeitstempel}_${cfg.name}_${suiten.join('+')}`);
await mkdir(ordner, { recursive: true });
await writeFile(join(ordner, 'ergebnis.json'), JSON.stringify({ info, faelle: P.faelle }, null, 2));
const esc = (s) => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
let md = `# Testlauf ${lauf}\n\n| Angabe | Wert |\n|---|---|\n` + Object.entries(info).map(([k, v]) => `| ${k} | ${esc(v)} |`).join('\n');
md += `\n\n**Ergebnis:** ${P.faelle.length} Fälle · ${zaehl('BESTANDEN')} bestanden · ${zaehl('NICHT BESTANDEN')} nicht bestanden · ${zaehl('BLOCKIERT')} blockiert · ${zaehl('FEHLER')} Fehler\n\n`;
md += '| ID | Risiko | Testfall | Status | Prüfungen | Dauer |\n|---|---|---|---|---|---|\n';
md += P.faelle.map((f) => `| ${f.id} | ${f.risiko} | ${esc(f.titel)} | ${f.status} | ${f.pruefungen.filter((p) => p.ok).length}/${f.pruefungen.length} | ${f.dauerMs} ms |`).join('\n');
md += '\n\n## Einzelergebnisse\n';
for (const f of P.faelle) {
  md += `\n### ${f.id} · ${esc(f.titel)} — ${f.status}\n\n`;
  if (f.notizen.length) md += f.notizen.map((n) => `- ${esc(n)}`).join('\n') + '\n\n';
  if (f.pruefungen.length) md += '| Prüfschritt | Soll | Ist | OK |\n|---|---|---|---|\n' + f.pruefungen.map((p) => `| ${esc(p.beschreibung)} | ${esc(p.soll)} | ${esc(p.ist)} | ${p.ok ? '✔' : '✘'} |`).join('\n') + '\n';
}
await writeFile(join(ordner, 'ergebnis.md'), md);
console.log(`\n${P.faelle.length} Fälle: ${zaehl('BESTANDEN')} bestanden, ${zaehl('NICHT BESTANDEN')} nicht bestanden, ${zaehl('BLOCKIERT')} blockiert, ${zaehl('FEHLER')} Fehler`);
console.log('Protokoll: ' + ordner);
process.exitCode = zaehl('NICHT BESTANDEN') + zaehl('FEHLER') > 0 ? 1 : 0;
