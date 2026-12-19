// Browser-Testskript für eine bestehende Tempus-Sitzung der Rolle Mitarbeit.
// Verwendung: Im Testsystem als Mitarbeit anmelden, Entwicklertools öffnen (F12 → Konsole),
// den gesamten Inhalt dieser Datei einfügen und Enter drücken. Das Ergebnis erscheint als Tabelle
// und wird zusätzlich als JSON in window.tempusErgebnis abgelegt.
// Es werden keine Zugangsdaten benötigt oder gelesen; das Skript nutzt die laufende Sitzung.
// Alle angelegten Testdaten (Notiz beginnt mit BT-) werden am Ende wieder gelöscht bzw. zurückgezogen.
(async () => {
  const lauf = 'BT-' + new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12);
  const erg = [];
  const api = async (method, path, body, kopf = true) => {
    const t0 = performance.now();
    const r = await fetch('/api/' + path, { method, credentials: 'same-origin', headers: { 'Content-Type': 'application/json', ...(kopf ? { 'X-Tempus': '1' } : {}) }, body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)) });
    const text = await r.text(); let json = null; try { json = text ? JSON.parse(text) : null; } catch { }
    return { status: r.status, json, ms: performance.now() - t0 };
  };
  const stand = async (m) => (await api('GET', 'state' + (m ? '?month=' + m : ''))).json;
  const snap = (s) => JSON.stringify({ e: s.entries, s: s.summary, a: s.absences });
  const netto = (e) => e.toMin - e.fromMin - e.pause;
  const fall = async (id, titel, fn) => {
    const f = { id, titel, status: 'BESTANDEN', pruefungen: [] };
    const pr = (b, ok, soll, ist) => { f.pruefungen.push({ b, ok: !!ok, soll: String(soll), ist: String(ist) }); if (!ok) f.status = 'NICHT BESTANDEN'; };
    try { await fn(pr, (b, ist, soll) => pr(b, ist === soll, soll, ist)); } catch (e) { f.status = 'FEHLER'; f.fehler = String(e); }
    erg.push(f);
  };
  const s0 = await stand(); const monat = s0.month; const person = s0.actor;
  const frei = s0.days.filter((z) => z.day < s0.today && z.arbeit === 0 && !s0.entries.some((e) => e.day === z.day)
    && !s0.absences.some((a) => ['Beantragt', 'Bewilligt'].includes(a.status) && a.von <= z.day && a.bis >= z.day)).map((z) => z.day);
  const planFrei = frei.filter((d) => s0.days.find((z) => z.day === d).plan > 0);
  const tag = planFrei[0] ?? frei[0]; const tag2 = planFrei[1];
  const pA = s0.projects[0].id, pB = s0.projects[1].id; const nA = s0.projects[0].name, nB = s0.projects[1].name;
  const stat = (s, n) => s.stats.find((x) => x.name === n)?.minutes ?? 0;
  const info = { lauf, url: location.origin, person: `${person.name} (${person.login}, ${person.role})`, monat, tag, tag2, heute: s0.today, start: new Date().toISOString() };
  const b = (day, from, to, pause, projectId, note) => ({ day, from, to, pause, projectId, note });
  let id;
  await fall('BT-ZE-01', 'Erfassen 08:00–12:30/30 → 240 min in Journal, Projektsumme, Saldo', async (pr, eq) => {
    const r = await api('POST', 'entries', b(tag, '08:00', '12:30', 30, pA, lauf + '-1')); eq('Status', r.status, 204);
    pr('Antwortzeit ≤ 1000 ms', r.ms <= 1000, '≤ 1000 ms', Math.round(r.ms) + ' ms');
    const s = await stand(monat); const e = s.entries.find((x) => x.note === lauf + '-1'); id = e?.id;
    eq('Nettominuten Journal', e && netto(e), 240); eq('Projektsumme +240', stat(s, nA) - stat(s0, nA), 240);
    eq('Saldo +240', s.summary.balance - s0.summary.balance, 240);
  });
  await fall('BT-ZE-02', 'Ändern auf 07:30–12:00/15, Projekt B → 255 min', async (pr, eq) => {
    eq('Status', (await api('PUT', 'entries/' + id, b(tag, '07:30', '12:00', 15, pB, lauf + '-1'))).status, 204);
    const s = await stand(monat); const e = s.entries.find((x) => x.id === id);
    eq('Nettominuten', e && netto(e), 255); eq('Projekt A zurück auf Ausgangswert', stat(s, nA) - stat(s0, nA), 0); eq('Projekt B +255', stat(s, nB) - stat(s0, nB), 255);
  });
  const fehl = [
    ['BT-FE-01', 'Pause zu lang bei Korrektur', 'PUT', () => 'entries/' + id, b(tag, '07:30', '12:00', 400, pB, lauf + '-1'), 'Pause'],
    ['BT-FE-02', 'Überschneidung', 'POST', () => 'entries', b(tag, '11:00', '13:00', 0, pA, lauf + '-x'), 'überschneidet'],
    ['BT-FE-03', 'Ende vor Beginn', 'POST', () => 'entries', b(tag, '15:00', '14:00', 0, pA, lauf + '-x'), 'nach dem Beginn'],
    ['BT-FE-04', 'Datum in der Zukunft', 'POST', () => 'entries', b('2099-01-05', '08:00', '09:00', 0, pA, lauf + '-x'), 'ausserhalb'],
    ['BT-FE-05', 'Zeitformat 7.30', 'POST', () => 'entries', b(tag, '7.30', '09:00', 0, pA, lauf + '-x'), 'HH:mm'],
    ['BT-FE-06', 'Notiz 301 Zeichen', 'POST', () => 'entries', b(tag, '14:00', '15:00', 0, pA, 'x'.repeat(301)), '300'],
  ];
  for (const [fid, titel, m, p, body, wort] of fehl) await fall(fid, 'Fehleingabe: ' + titel + ' – Daten bleiben erhalten', async (pr, eq) => {
    const vor = await stand(monat); const r = await api(m, p(), body);
    eq('Status 400', r.status, 400); pr(`Meldung nennt «${wort}»`, (r.json?.error ?? '').includes(wort), wort, r.json?.error);
    const nach = await stand(monat); pr('Daten vor/nach identisch', snap(vor) === snap(nach), 'identisch', snap(vor) === snap(nach) ? 'identisch' : 'abweichend');
  });
  await fall('BT-RR-01', 'Mitarbeit: kein Zugriff auf fremde Daten und Verwaltungsfunktionen', async (pr, eq) => {
    const fremd = person.id === 2 ? 3 : 2;
    eq('GET fremdes Journal', (await api('GET', 'state?person=' + fremd)).status, 403);
    eq('GET HR-Stundenliste', (await api('GET', 'hr/hours?month=' + monat)).status, 403);
    eq('GET Projektbericht', (await api('GET', 'project-report?month=' + monat)).status, 403);
    eq('GET fremdes Lohnblatt', (await api('GET', `hr/slip/${fremd}?month=${monat}`)).status, 403);
    eq('POST Monatsabschluss fremd', (await api('POST', `people/${fremd}/close`, { month: '2026-11', closed: true })).status, 403);
    eq('POST Projekt anlegen', (await api('POST', 'projects', { name: '' })).status, 403);
    eq('POST Konto anlegen', (await api('POST', 'people', { name: '' })).status, 403);
    eq('Schreiben ohne X-Tempus-Kopfzeile', (await api('POST', 'entries', b(tag, '14:00', '15:00', 0, pA, lauf + '-x'), false)).status, 403);
    eq('Personenauswahl enthält nur eigene Person', s0.people.length, 1);
  });
  await fall('BT-AB-01', 'Beantragte Ferien verändern den Saldo nicht, Rückzug möglich', async (pr, eq) => {
    if (!tag2) { pr('Vorbedingung zweiter freier Plantag', false, 'vorhanden', 'fehlt'); return; }
    const vor = await stand(monat);
    eq('Antrag', (await api('POST', 'absences', { von: tag2, bis: tag2, kind: 'Ferien', note: lauf })).status, 204);
    let s = await stand(monat); const a = s.absences.find((x) => x.note === lauf);
    eq('Status Beantragt', a?.status, 'Beantragt'); eq('Saldo unverändert', s.summary.balance, vor.summary.balance);
    eq('Überschneidender Antrag abgewiesen', (await api('POST', 'absences', { von: tag2, bis: tag2, kind: 'Krankheit', note: lauf + 'x' })).status, 400);
    eq('Eigenen Antrag bewilligen verboten', (await api('PUT', 'absences/' + a.id, { status: 'Bewilligt' })).status, 403);
    eq('Zurückziehen', (await api('PUT', 'absences/' + a.id, { status: 'Zurückgezogen' })).status, 204);
    s = await stand(monat); eq('Status Zurückgezogen', s.absences.find((x) => x.id === a.id)?.status, 'Zurückgezogen');
  });
  await fall('BT-LP-01', '10 zeitgleiche überlappende Buchungen → genau eine gespeichert', async (pr, eq) => {
    const res = await Promise.all([...Array(10)].map((_, i) => api('POST', 'entries', b(tag, '18:00', '19:00', i, pA, lauf + '-race'))));
    eq('Erfolgreiche Anfragen', res.filter((r) => r.status === 204).length, 1);
    eq('Abgewiesen mit «überschneidet»', res.filter((r) => r.status === 400 && (r.json?.error ?? '').includes('überschneidet')).length, 9);
    eq('Gespeicherte Buchungen im Intervall', (await stand(monat)).entries.filter((e) => e.day === tag && e.fromMin < 1140 && e.toMin > 1080).length, 1);
  });
  await fall('BT-LP-02', '30 parallele Abrufe des Zeitkontos (Homeoffice/unterwegs über Internet)', async (pr, eq) => {
    const res = await Promise.all([...Array(30)].map(() => api('GET', 'state?month=' + monat)));
    const ms = res.map((r) => r.ms).sort((x, y) => x - y); const p95 = ms[Math.ceil(0.95 * ms.length) - 1];
    eq('Alle Antworten 200', res.every((r) => r.status === 200), true);
    pr('p95 ≤ 1000 ms', p95 <= 1000, '≤ 1000 ms', `Median ${Math.round(ms[14])} ms, p95 ${Math.round(p95)} ms, max ${Math.round(ms.at(-1))} ms`);
  });
  await fall('BT-ZE-03', 'Stempeluhr: Start, Doppelstart abweisen, Verwerfen ohne Buchung', async (pr, eq) => {
    if (s0.timer) { pr('Vorbedingung: keine laufende Uhr', false, 'keine', 'läuft'); return; }
    const vor = await stand();
    eq('Start', (await api('POST', 'timer/start', { projectId: pA, note: lauf + '-uhr' })).status, 204);
    const laeuft = !!(await stand()).timer; pr('Uhr läuft', laeuft, 'läuft', laeuft ? 'läuft' : 'gestoppt');
    const r = await api('POST', 'timer/start', { projectId: pA, note: '' }); eq('Doppelstart 400', r.status, 400); pr('Meldung', (r.json?.error ?? '').includes('läuft bereits'), 'läuft bereits', r.json?.error);
    eq('Verwerfen', (await api('DELETE', 'timer')).status, 204);
    const s = await stand(); eq('Uhr gestoppt', s.timer, null); eq('Keine Buchung entstanden', s.entries.length, vor.entries.length);
  });
  await fall('BT-ZE-04', 'Aufräumen: alle Testbuchungen gelöscht, Saldo wie vorher', async (pr, eq) => {
    const s = await stand(monat);
    for (const e of s.entries.filter((x) => x.note.startsWith(lauf))) eq('Löschen #' + e.id, (await api('DELETE', 'entries/' + e.id)).status, 204);
    const n = await stand(monat); eq('Saldo wie vor dem Test', n.summary.balance, s0.summary.balance); eq('Keine Testbuchungen mehr', n.entries.filter((x) => x.note.startsWith(lauf)).length, 0);
  });
  info.ende = new Date().toISOString();
  window.tempusErgebnis = { info, erg };
  console.table(erg.map((f) => ({ id: f.id, titel: f.titel, status: f.status, ok: f.pruefungen.filter((p) => p.ok).length + '/' + f.pruefungen.length })));
  return { info, erg };
})();
