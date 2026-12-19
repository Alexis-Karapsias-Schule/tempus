# Testlauf AT202612191925-3188

| Angabe | Wert |
|---|---|
| lauf | AT202612191925-3188 |
| umgebung | lokal |
| baseUrl | http://127.0.0.1:5184 |
| start | 2026-12-19T19:25:16.677Z |
| node | v22.19.0 |
| sha256_tempus.js | fe03e9264b4702ee |
| sha256_tempus.css | e19ac689c8c28ca9 |
| sha256_index.html | 5fa03a6817e0fbdb |
| server | Kestrel |
| serverDatum | Sat, 19 Dec 2026 19:25:15 GMT |
| quellstandLokal | 009b57c |
| arbeitsverzeichnisSauber | false |
| ende | 2026-12-19T19:25:24.097Z |

**Ergebnis:** 4 Fälle · 4 bestanden · 0 nicht bestanden · 0 blockiert · 0 Fehler

| ID | Risiko | Testfall | Status | Prüfungen | Dauer |
|---|---|---|---|---|---|
| LP-01 | R5 | 50 Personen melden sich gleichzeitig an und buchen je 5× parallel (Lesen/Schreiben/Kontrolle) | BESTANDEN | 9/9 | 2355 ms |
| LP-02 | R5 | Zeitgleiche überlappende Buchungen derselben Person: höchstens eine bleibt bestehen | BESTANDEN | 3/3 | 39 ms |
| LP-03 | R5 | Aufräumen nach Last: alle Testbuchungen entfernt, keine Restdaten | BESTANDEN | 1/1 | 1570 ms |
| RD-01 | R1 | Restdatenkontrolle: 50 Konten ohne Testbuchungen früherer Läufe | BESTANDEN | 2/2 | 3057 ms |

## Einzelergebnisse

### LP-01 · 50 Personen melden sich gleichzeitig an und buchen je 5× parallel (Lesen/Schreiben/Kontrolle) — BESTANDEN

- Testtag 2026-12-18, Zeitfenster 00:00–01:15, Monat 2026-12
- login: n=50, Median 427 ms, p95 503 ms, max 521 ms
- lesen: n=500, Median 52 ms, p95 121 ms, max 161 ms
- schreiben: n=250, Median 107 ms, p95 166 ms, max 185 ms
- bericht: n=10, Median 153 ms, p95 210 ms, max 210 ms
- Gesamtdauer Lastphase 1383 ms, 550 Anfragen/s

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Alle Anmeldungen erfolgreich | 50 | 50 | ✔ |
| Anmeldung p95 ≤ 3000 ms | ≤ 3000 | 503 | ✔ |
| Lesen p95 ≤ 1000 ms | ≤ 1000 | 121 | ✔ |
| Schreiben p95 ≤ 1500 ms | ≤ 1500 | 166 | ✔ |
| Auswertungen (HR-Liste, Projektbericht) p95 ≤ 3000 ms | ≤ 3000 | 210 | ✔ |
| Keine Einzelanfrage über 5000 ms | ≤ 5000 | 521 | ✔ |
| Fehler/Abbrüche (Status ≠ 2xx, Netzwerkfehler, fehlende Buchungen) | 0 | 0 | ✔ |
| Kein Datenverlust: alle bestätigten Buchungen gespeichert | 0 | 0 | ✔ |
| Gespeicherte Lastbuchungen gesamt | 250 | 250 | ✔ |

### LP-02 · Zeitgleiche überlappende Buchungen derselben Person: höchstens eine bleibt bestehen — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Genau eine Anfrage erfolgreich | 1 | 1 | ✔ |
| Übrige mit Meldung «überschneidet» abgewiesen | 9 | 9 | ✔ |
| Genau eine Buchung im Intervall gespeichert | 1 | 1 | ✔ |

### LP-03 · Aufräumen nach Last: alle Testbuchungen entfernt, keine Restdaten — BESTANDEN

- 251 Testbuchungen gelöscht (nacheinander, mit Wiederholung bei Netzwerkfehlern)

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Verbleibende Testbuchungen | 0 | 0 | ✔ |

### RD-01 · Restdatenkontrolle: 50 Konten ohne Testbuchungen früherer Läufe — BESTANDEN

- Monate 2026-11, 2026-12; gefunden 0, gelöscht 0

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Alle Konten geprüft | 0 | 0 | ✔ |
| Verbleibende Testbuchungen | 0 | 0 | ✔ |
