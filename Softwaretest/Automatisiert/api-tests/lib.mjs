// Hilfsfunktionen für die Tempus-API-Tests (Node.js >= 20, keine externen Pakete).
// Zugangsdaten werden ausschliesslich aus Umgebungsvariablen oder aus der lokalen
// Demo-Konfiguration gelesen und nie protokolliert.
import { createHash, randomBytes } from 'node:crypto';

export const pause = (ms) => new Promise((r) => setTimeout(r, ms));
export const hhmm = (min) => `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;
export const fmtMin = (m) => `${m < 0 ? '−' : ''}${Math.floor(Math.abs(m) / 60)}:${String(Math.abs(m) % 60).padStart(2, '0')}`;
export const zufall = (n = 6) => randomBytes(n).toString('hex');

export class Umgebung {
  constructor(cfg) {
    this.cfg = cfg;
    this.base = cfg.baseUrl.replace(/\/$/, '');
    const bu = process.env.TEMPUS_BASIC_USER, bp = process.env.TEMPUS_BASIC_PASSWORT;
    this.basic = bu && bp ? 'Basic ' + Buffer.from(`${bu}:${bp}`).toString('base64') : null;
  }
  passwort() {
    const p = process.env.TEMPUS_PASSWORT || this.cfg.demoPasswort;
    if (!p) throw new Error('Kein Passwort: Umgebungsvariable TEMPUS_PASSWORT setzen.');
    return p;
  }
  get https() { return this.base.startsWith('https://'); }
}

export class Client {
  constructor(env, login, rolle = '') {
    this.env = env; this.login = login; this.rolle = rolle; this.cookie = null; this.state = null;
  }
  async raw(method, path, body, opt = {}) {
    const headers = {};
    if (this.env.basic) headers['Authorization'] = this.env.basic;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (opt.ohneKopfzeile !== true && method !== 'GET') headers['X-Tempus'] = '1';
    if (opt.origin) headers['Origin'] = opt.origin;
    if (this.cookie && opt.ohneCookie !== true) headers['Cookie'] = this.cookie;
    const t0 = performance.now();
    let res, text = '';
    try {
      res = await fetch(this.env.base + path, { method, headers, body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)) });
      text = await res.text();
    } catch (e) {
      return { status: 0, ms: performance.now() - t0, json: null, text: String(e), headers: new Headers(), netzwerkfehler: true };
    }
    const ms = performance.now() - t0;
    let json = null; try { json = text ? JSON.parse(text) : null; } catch { /* kein JSON */ }
    return { status: res.status, ms, json, text, headers: res.headers };
  }
  async anmelden(passwort) {
    const r = await this.raw('POST', '/api/login', { login: this.login, password: passwort ?? this.env.passwort() });
    const sc = r.headers.get('set-cookie');
    if (r.status === 204 && sc) this.cookie = sc.split(';')[0];
    r.setCookie = sc;
    return r;
  }
  async abmelden() { if (this.cookie) await this.raw('POST', '/api/logout', {}); this.cookie = null; }
  async get(path) { return this.raw('GET', path); }
  async stand(monat, person) {
    const q = new URLSearchParams(); if (monat) q.set('month', monat); if (person) q.set('person', person);
    const r = await this.get('/api/state?' + q);
    if (r.status !== 200) throw new Error(`state ${monat ?? ''} für ${this.login}: HTTP ${r.status} ${r.text}`);
    return r.json;
  }
}

// Ergebnisprotokoll -----------------------------------------------------------
export class Protokoll {
  constructor() { this.faelle = []; }
  async fall(id, titel, risiko, fn) {
    const f = { id, titel, risiko, status: 'BESTANDEN', pruefungen: [], notizen: [], start: new Date().toISOString(), dauerMs: 0 };
    this.faelle.push(f);
    const t0 = performance.now();
    const ctx = {
      pruefe: (beschreibung, ok, soll, ist) => {
        f.pruefungen.push({ beschreibung, ok: !!ok, soll: String(soll), ist: String(ist) });
        if (!ok && f.status === 'BESTANDEN') f.status = 'NICHT BESTANDEN';
        return !!ok;
      },
      gleich: (beschreibung, ist, soll) => ctx.pruefe(beschreibung, ist === soll, soll, ist),
      notiz: (t) => f.notizen.push(t),
      blockiert: (grund) => { f.status = 'BLOCKIERT'; f.notizen.push('Vorbedingung nicht erfüllt: ' + grund); throw new Blockiert(grund); },
    };
    try { await fn(ctx); }
    catch (e) {
      if (!(e instanceof Blockiert)) { f.status = 'FEHLER'; f.notizen.push('Ausnahme: ' + (e?.stack || e)); }
    }
    f.dauerMs = Math.round(performance.now() - t0);
    const sym = { 'BESTANDEN': 'OK  ', 'NICHT BESTANDEN': 'FAIL', 'BLOCKIERT': 'BLCK', 'FEHLER': 'ERR ' }[f.status];
    console.log(`[${sym}] ${id} ${titel} (${f.dauerMs} ms)`);
    for (const p of f.pruefungen.filter((p) => !p.ok)) console.log(`       ✗ ${p.beschreibung}: Soll ${p.soll} | Ist ${p.ist}`);
    return f;
  }
}
export class Blockiert extends Error {}

export function sha256kurz(buf) { return createHash('sha256').update(buf).digest('hex').slice(0, 16); }

export function perzentil(werte, p) {
  if (!werte.length) return 0;
  const s = [...werte].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.ceil((p / 100) * s.length) - 1)];
}

export function wochentag(iso) { const d = new Date(iso + 'T12:00:00Z'); return (d.getUTCDay() + 6) % 7; }
export function tageImMonat(monat) {
  const [y, m] = monat.split('-').map(Number); const n = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from({ length: n }, (_, i) => `${monat}-${String(i + 1).padStart(2, '0')}`);
}
export function vormonat(monat) {
  const [y, m] = monat.split('-').map(Number); const d = new Date(Date.UTC(y, m - 2, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

// Eine Buchung im Zustand suchen (Kennzeichnung über Notiz)
export const findeBuchung = (state, notiz) => state.entries.find((e) => e.note === notiz);
export const schnappschuss = (state) => JSON.stringify({ e: [...state.entries].sort((a, b) => a.id - b.id), s: state.summary, a: state.absences });
