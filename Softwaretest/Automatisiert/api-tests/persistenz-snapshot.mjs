// Persistenztest (ZE-07): Datenstand einer Person vor und nach einem Neustart vergleichen.
// 1) node persistenz-snapshot.mjs speichern   2) App beenden und neu starten   3) node persistenz-snapshot.mjs vergleichen
// Umgebung lokal; Login über --login (Standard: konten.mitarbeit2 der Konfiguration).
import { readFile, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { Umgebung, Client } from './lib.mjs';

const hier = dirname(fileURLToPath(import.meta.url));
const modus = process.argv[2];
const cfg = JSON.parse((await readFile(join(hier, 'konfiguration.lokal.json'), 'utf8')).replace(/^\uFEFF/, ''));
const login = process.argv.includes('--login') ? process.argv[process.argv.indexOf('--login') + 1] : cfg.konten.mitarbeit2;
const c = new Client(new Umgebung(cfg), login);
if ((await c.anmelden()).status !== 204) throw new Error('Anmeldung fehlgeschlagen');
const monate = ['2026-10', '2026-11', '2026-12'];
const daten = {};
for (const m of monate) { const s = await c.stand(m); daten[m] = { entries: s.entries, absences: s.absences, summary: s.summary, closed: s.closed }; }
const hash = createHash('sha256').update(JSON.stringify(daten)).digest('hex').slice(0, 16);
const datei = join(hier, '..', '..', 'Ergebnisse', 'persistenz-vorher.json');
if (modus === 'speichern') {
  await writeFile(datei, JSON.stringify({ login, zeit: new Date().toISOString(), hash, daten }, null, 1));
  console.log(`Gespeichert: ${login}, ${monate.map((m) => `${m}: ${daten[m].entries.length} Buchungen`).join(', ')}, Hash ${hash}`);
} else {
  const vorher = JSON.parse(await readFile(datei, 'utf8'));
  const gleich = vorher.hash === hash;
  console.log(`Vergleich ${login}: vorher ${vorher.hash} (${vorher.zeit}), nachher ${hash} → ${gleich ? 'IDENTISCH (BESTANDEN)' : 'ABWEICHEND (NICHT BESTANDEN)'}`);
  process.exitCode = gleich ? 0 : 1;
}
