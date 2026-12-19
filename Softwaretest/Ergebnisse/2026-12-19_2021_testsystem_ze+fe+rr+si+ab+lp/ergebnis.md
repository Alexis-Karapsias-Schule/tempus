# Testlauf AT202612191918-c967

| Angabe | Wert |
|---|---|
| lauf | AT202612191918-c967 |
| umgebung | testsystem |
| baseUrl | https://g08.ina3b.gbssg.ch |
| start | 2026-12-19T19:18:23.344Z |
| node | v22.19.0 |
| sha256_tempus.js | fe03e9264b4702ee |
| sha256_tempus.css | e19ac689c8c28ca9 |
| sha256_index.html | 5fa03a6817e0fbdb |
| server | Kestrel |
| serverDatum | Sat, 19 Dec 2026 19:22:09 GMT |
| quellstandLokal | 009b57c |
| arbeitsverzeichnisSauber | false |
| ende | 2026-12-19T19:21:36.607Z |

**Ergebnis:** 49 Fälle · 45 bestanden · 3 nicht bestanden · 0 blockiert · 1 Fehler

| ID | Risiko | Testfall | Status | Prüfungen | Dauer |
|---|---|---|---|---|---|
| ZE-01 | R1 | Arbeitszeit erfassen: 08:00–12:30, 30 min Pause ergibt 240 Minuten in Journal und Projektsumme | BESTANDEN | 9/9 | 91 ms |
| ZE-02 | R1 | Mehrere Buchungen pro Tag, direkt anschliessend und mit Ende 24:00 | BESTANDEN | 4/4 | 114 ms |
| ZE-03 | R1 | Arbeitszeit ändern (Zeit, Pause, Projekt) und neu berechnen | BESTANDEN | 11/11 | 115 ms |
| ZE-04 | R1 | Korrekte Buchungen bleiben gespeichert (neue Sitzung, nach Fehleingabe) | BESTANDEN | 4/4 | 739 ms |
| ZE-05 | R1 | Eigene Buchungen löschen stellt Ausgangszustand wieder her | BESTANDEN | 4/4 | 195 ms |
| ZE-06 | R1 | Stempeluhr: starten, Doppelstart abweisen, verwerfen, starten/stoppen ergibt Buchung | BESTANDEN | 16/16 | 61672 ms |
| FE-01 | R4 | Fehleingabe: Ende vor Beginn | BESTANDEN | 4/4 | 119 ms |
| FE-02 | R4 | Fehleingabe: Pause so lang wie die Anwesenheit (Grenzwert) | BESTANDEN | 4/4 | 110 ms |
| FE-03 | R4 | Fehleingabe: Negative Pause | BESTANDEN | 3/3 | 114 ms |
| FE-04 | R4 | Fehleingabe: Überschneidung mit gespeicherter Buchung | BESTANDEN | 3/3 | 118 ms |
| FE-05 | R4 | Fehleingabe: Datum in der Zukunft (morgen) | BESTANDEN | 3/3 | 111 ms |
| FE-06 | R4 | Fehleingabe: Datum vor dem Eintritt | BESTANDEN | 3/3 | 121 ms |
| FE-07 | R4 | Fehleingabe: Ungültiges Kalenderdatum 30. Februar | BESTANDEN | 3/3 | 122 ms |
| FE-08 | R4 | Fehleingabe: Jahr ausserhalb 2000–2099 | BESTANDEN | 4/4 | 116 ms |
| FE-09 | R4 | Fehleingabe: Zeitformat 25:00 | BESTANDEN | 3/3 | 112 ms |
| FE-10 | R4 | Fehleingabe: Notiz mit 301 Zeichen (Grenzwert +1) | BESTANDEN | 3/3 | 122 ms |
| FE-11 | R4 | Fehleingabe: Unbekanntes Projekt | BESTANDEN | 3/3 | 122 ms |
| FE-12 | R4 | Fehleingabe: Pause als Text statt Zahl (Typfehler) | NICHT BESTANDEN | 2/3 | 3677 ms |
| FE-13 | R4 | Fehleingabe: Korrektur mit zu langer Pause an gespeicherter Buchung | BESTANDEN | 3/3 | 130 ms |
| FE-14 | R4 | Fehleingabe: Abwesenheit mit umgekehrtem Zeitraum | BESTANDEN | 4/4 | 116 ms |
| FE-15 | R4 | Fehleingabe: Unbekannte Abwesenheitsart | BESTANDEN | 3/3 | 233 ms |
| FE-16 | R4 | Fehleingabe: Leeres Datum (Pflichtfeld) | BESTANDEN | 3/3 | 307 ms |
| RR-01 | R3 | Testkonten sind den Geschäftsrollen zugeordnet | BESTANDEN | 7/7 | 6996 ms |
| RR-02 | R3 | Jede Rolle liest das eigene Zeitkonto | BESTANDEN | 15/15 | 2218 ms |
| RR-03 | R3 | Fremdes Personenjournal: nur HR und Administration | BESTANDEN | 7/7 | 223 ms |
| RR-04 | R3 | Projektstunden: Projektleitung nur zugewiesene, Entwicklungsleitung/Admin alle Projekte | BESTANDEN | 16/16 | 239 ms |
| RR-05 | R3 | HR-Stundenliste und Lohnblätter: nur HR und Administration | BESTANDEN | 15/15 | 687 ms |
| RR-06 | R3 | Fremde Buchungen können weder geändert noch gelöscht werden | BESTANDEN | 13/13 | 534 ms |
| RR-07 | R3 | Verwaltungsfunktionen (Konten, Pensen, Projekte, Leitung) nur für Administration | BESTANDEN | 22/22 | 753 ms |
| RR-08 | R3 | Abwesenheitsanträge: nur HR/Administration entscheiden, Person zieht eigenen Antrag zurück | BESTANDEN | 13/13 | 462 ms |
| RR-09 | R3 | HR bearbeitet keine eigenen HR-Vorgänge (Antrag, Monatsabschluss, Lohnblatt) | NICHT BESTANDEN | 5/7 | 326 ms |
| RR-10 | R3 | Ohne Anmeldung kein Zugriff | BESTANDEN | 4/4 | 134 ms |
| SI-01 | R3 | Sitzungs-Cookie: HttpOnly, SameSite=Strict (bei HTTPS Secure) | BESTANDEN | 5/5 | 604 ms |
| SI-02 | R3 | Schreibzugriffe nur mit X-Tempus-Kopfzeile und gleicher Herkunft | BESTANDEN | 3/3 | 224 ms |
| SI-03 | R3 | Sicherheitskopfzeilen: kein Browsercache für API, Einbettung gesperrt | BESTANDEN | 3/3 | 39 ms |
| SI-04 | R3 | Anmeldebegrenzung nach 10 Fehlversuchen (ohne bestehendes Konto) | BESTANDEN | 3/3 | 404 ms |
| SI-05 | R3 | Falsches Passwort: verständliche Meldung ohne Hinweis auf existierende Logins | BESTANDEN | 3/3 | 590 ms |
| AB-01 | R2 | Teilzeit: Soll, Gutschrift, Monatsdifferenz und Saldo stimmen mit Nachrechnung überein | BESTANDEN | 8/8 | 306 ms |
| AB-02 | R2 | Projektsumme und Monatstotal nach Erfassung und Korrektur | BESTANDEN | 15/15 | 659 ms |
| AB-03 | R2 | Teilzeit: Arbeit an planfreiem Tag erhöht den Gleitzeitsaldo | BESTANDEN | 5/5 | 118 ms |
| AB-04 | R2 | Monatsabrechnung mit Ferien: Gutschrift = Tagesplan, Differenz 0 | BESTANDEN | 10/10 | 273 ms |
| AB-05 | R2 | Monatsabrechnung mit Krankheit: Gutschrift = Tagesplan | BESTANDEN | 10/10 | 292 ms |
| AB-06 | R2 | Gleitzeitabbau: Soll bleibt, keine Gutschrift (Differenz −Tagesplan) | BESTANDEN | 10/10 | 2769 ms |
| AB-07 | R2 | Unbezahlter Urlaub: Soll 0, unbezahlte Stunden in HR-Liste | BESTANDEN | 11/11 | 479 ms |
| AB-08 | R2 | Bewilligung bei bestehender Arbeitsbuchung im Zeitraum wird verhindert | BESTANDEN | 4/4 | 143 ms |
| AB-09 | R2 | Aufräumen: Ausgangszustand der Abrechnung wiederhergestellt | BESTANDEN | 2/2 | 206 ms |
| LP-01 | R5 | 43 Personen melden sich gleichzeitig an und buchen je 5× parallel (Lesen/Schreiben/Kontrolle) | NICHT BESTANDEN | 4/9 | 76329 ms |
| LP-02 | R5 | Zeitgleiche überlappende Buchungen derselben Person: höchstens eine bleibt bestehen | BESTANDEN | 3/3 | 160 ms |
| LP-03 | R5 | Aufräumen nach Last: alle Testbuchungen entfernt, keine Restdaten | FEHLER | 0/0 | 23264 ms |

## Einzelergebnisse

### ZE-01 · Arbeitszeit erfassen: 08:00–12:30, 30 min Pause ergibt 240 Minuten in Journal und Projektsumme — BESTANDEN

- Person nora.keller, Monat 2026-12, Tag 2026-12-01, Projekt Kundenportal

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| POST /api/entries Status | 204 | 204 | ✔ |
| Antwortzeit ≤ 1000 ms | ≤ 1000 ms | 51 ms | ✔ |
| Buchung im Journal vorhanden | vorhanden | #2104 | ✔ |
| Journal: Nettominuten | 240 | 240 | ✔ |
| Tageszeile: Arbeit | 240 | 240 | ✔ |
| Projektsumme (Übersicht) +240 | 240 | 240 | ✔ |
| Monatsarbeit +240 | 240 | 240 | ✔ |
| Saldo +240 | 240 | 240 | ✔ |
| Änderungsprotokoll enthält die Erfassung | Eintrag «Arbeitszeit erfasst» | Arbeitszeit erfasst · 2026-12-01 08:00–12:30, 30 min Pause | ✔ |

### ZE-02 · Mehrere Buchungen pro Tag, direkt anschliessend und mit Ende 24:00 — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Anschlussbuchung 12:30–13:00 (Grenzfall: direkt folgend) Status | 204 | 204 | ✔ |
| Buchung bis 24:00 (Grenzfall) Status | 204 | 204 | ✔ |
| Anzahl Buchungen am Tag | 3 | 3 | ✔ |
| Tagesarbeit 240+30+30 | 300 | 300 | ✔ |

### ZE-03 · Arbeitszeit ändern (Zeit, Pause, Projekt) und neu berechnen — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| PUT Status | 204 | 204 | ✔ |
| Gleiche Buchungs-ID bleibt bestehen | #2104 | vorhanden | ✔ |
| Neuer Beginn | 450 | 450 | ✔ |
| Neues Ende | 720 | 720 | ✔ |
| Neue Pause | 15 | 15 | ✔ |
| Neues Projekt | 2 | 2 | ✔ |
| Nettominuten | 255 | 255 | ✔ |
| Projekt A −240 | -240 | -240 | ✔ |
| Projekt B +255 | 255 | 255 | ✔ |
| Monatsarbeit +15 | 15 | 15 | ✔ |
| Änderungsprotokoll enthält Korrektur | Eintrag «korrigiert» | Arbeitszeit korrigiert · 2026-12-01 07:30–12:00, 15 min Pause | ✔ |

### ZE-04 · Korrekte Buchungen bleiben gespeichert (neue Sitzung, nach Fehleingabe) — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Fehlerhafte Korrektur wird abgewiesen | 400 | 400 | ✔ |
| Zweite, unabhängige Sitzung | 204 | 204 | ✔ |
| Buchungen und Summen in neuer Sitzung identisch | identischer Datenstand | identisch | ✔ |
| Buchung nach Fehleingabe unverändert (Pause) | 15 | 15 | ✔ |

### ZE-05 · Eigene Buchungen löschen stellt Ausgangszustand wieder her — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Gelöschte Testbuchungen | 3 | 3 | ✔ |
| Monatsarbeit wie vor dem Test | 0 | 0 | ✔ |
| Saldo wie vor dem Test | -7580 | -7580 | ✔ |
| Löschung protokolliert | Eintrag «gelöscht» | Arbeitszeit gelöscht · 2026-12-01, Buchung 2106 | ✔ |

### ZE-06 · Stempeluhr: starten, Doppelstart abweisen, verwerfen, starten/stoppen ergibt Buchung — BESTANDEN

- Warte 61 Sekunden auf eine volle Minute …

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Start Status | 204 | 204 | ✔ |
| Status «läuft» (timer gesetzt) | timer gesetzt | {"day":"2026-12-19","fromMin":1222,"projectId":1,"note":"AT202612191918-c967-ZE-uhr"} | ✔ |
| Zweiter Start: HTTP-Status | 400 | 400 | ✔ |
| Zweiter Start: Meldung nennt «läuft bereits» | enthält «läuft bereits» | Stempeluhr läuft bereits. | ✔ |
| Verwerfen Status | 204 | 204 | ✔ |
| Nach Verwerfen keine Uhr | null | null | ✔ |
| Verwerfen erzeugt keine Buchung | 0 | 0 | ✔ |
| Neustart Status | 204 | 204 | ✔ |
| Stoppen vor einer vollen Minute: HTTP-Status | 400 | 400 | ✔ |
| Stoppen vor einer vollen Minute: Meldung nennt «Minute» | enthält «Minute» | Mindestens eine volle Zeitminute abwarten oder die Uhr verwerfen. | ✔ |
| Stoppen Status | 204 | 204 | ✔ |
| Buchung aus Stempeluhr vorhanden | vorhanden | 2026-12-19 20:22–20:23 | ✔ |
| Buchung beginnt bei gespeicherter Startzeit | 1222 | 1222 | ✔ |
| Dauer ≥ 1 Minute | ≥ 1 | 1 | ✔ |
| Uhr nach Stoppen gestoppt | null | null | ✔ |
| Aufräumen: Stempelbuchung gelöscht | 204 | 204 | ✔ |

### FE-01 · Fehleingabe: Ende vor Beginn — BESTANDEN

- Meldung: «Das Ende muss am selben Tag nach dem Beginn liegen.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «Ende» | enthält «Ende» | Das Ende muss am selben Tag nach dem Beginn liegen. | ✔ |
| Abweisung: Meldung nennt «nach dem Beginn» | enthält «nach dem Beginn» | Das Ende muss am selben Tag nach dem Beginn liegen. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-02 · Fehleingabe: Pause so lang wie die Anwesenheit (Grenzwert) — BESTANDEN

- Meldung: «Die Pause muss kürzer als die erfasste Zeit sein.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «Pause» | enthält «Pause» | Die Pause muss kürzer als die erfasste Zeit sein. | ✔ |
| Abweisung: Meldung nennt «kürzer» | enthält «kürzer» | Die Pause muss kürzer als die erfasste Zeit sein. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-03 · Fehleingabe: Negative Pause — BESTANDEN

- Meldung: «Die Pause muss kürzer als die erfasste Zeit sein.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «Pause» | enthält «Pause» | Die Pause muss kürzer als die erfasste Zeit sein. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-04 · Fehleingabe: Überschneidung mit gespeicherter Buchung — BESTANDEN

- Meldung: «Dieser Zeitraum überschneidet sich mit einer Buchung.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «überschneidet» | enthält «überschneidet» | Dieser Zeitraum überschneidet sich mit einer Buchung. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-05 · Fehleingabe: Datum in der Zukunft (morgen) — BESTANDEN

- Meldung: «Arbeitstag liegt ausserhalb des zulässigen Zeitraums.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «ausserhalb» | enthält «ausserhalb» | Arbeitstag liegt ausserhalb des zulässigen Zeitraums. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-06 · Fehleingabe: Datum vor dem Eintritt — BESTANDEN

- Meldung: «Arbeitstag liegt ausserhalb des zulässigen Zeitraums.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «ausserhalb» | enthält «ausserhalb» | Arbeitstag liegt ausserhalb des zulässigen Zeitraums. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-07 · Fehleingabe: Ungültiges Kalenderdatum 30. Februar — BESTANDEN

- Meldung: «Bitte ein gültiges Datum zwischen 2000 und 2099 wählen.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «gültiges Datum» | enthält «gültiges Datum» | Bitte ein gültiges Datum zwischen 2000 und 2099 wählen. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-08 · Fehleingabe: Jahr ausserhalb 2000–2099 — BESTANDEN

- Meldung: «Bitte ein gültiges Datum zwischen 2000 und 2099 wählen.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «2000» | enthält «2000» | Bitte ein gültiges Datum zwischen 2000 und 2099 wählen. | ✔ |
| Abweisung: Meldung nennt «2099» | enthält «2099» | Bitte ein gültiges Datum zwischen 2000 und 2099 wählen. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-09 · Fehleingabe: Zeitformat 25:00 — BESTANDEN

- Meldung: «Zeit bitte als HH:mm eingeben.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «HH:mm» | enthält «HH:mm» | Zeit bitte als HH:mm eingeben. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-10 · Fehleingabe: Notiz mit 301 Zeichen (Grenzwert +1) — BESTANDEN

- Meldung: «Text muss zwischen 0 und 300 Zeichen lang sein.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «300» | enthält «300» | Text muss zwischen 0 und 300 Zeichen lang sein. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-11 · Fehleingabe: Unbekanntes Projekt — BESTANDEN

- Meldung: «Projekt unbekannt.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «Projekt» | enthält «Projekt» | Projekt unbekannt. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-12 · Fehleingabe: Pause als Text statt Zahl (Typfehler) — NICHT BESTANDEN

- Meldung: «»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «Pause» | enthält «Pause» | (leer) | ✘ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-13 · Fehleingabe: Korrektur mit zu langer Pause an gespeicherter Buchung — BESTANDEN

- Meldung: «Die Pause muss kürzer als die erfasste Zeit sein.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «Pause» | enthält «Pause» | Die Pause muss kürzer als die erfasste Zeit sein. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-14 · Fehleingabe: Abwesenheit mit umgekehrtem Zeitraum — BESTANDEN

- Meldung: «Abwesenheitszeitraum ungültig.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «Zeitraum» | enthält «Zeitraum» | Abwesenheitszeitraum ungültig. | ✔ |
| Abweisung: Meldung nennt «ungültig» | enthält «ungültig» | Abwesenheitszeitraum ungültig. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-15 · Fehleingabe: Unbekannte Abwesenheitsart — BESTANDEN

- Meldung: «Abwesenheitsart unbekannt.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «Abwesenheitsart» | enthält «Abwesenheitsart» | Abwesenheitsart unbekannt. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### FE-16 · Fehleingabe: Leeres Datum (Pflichtfeld) — BESTANDEN

- Meldung: «Bitte ein gültiges Datum zwischen 2000 und 2099 wählen.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «Datum» | enthält «Datum» | Bitte ein gültiges Datum zwischen 2000 und 2099 wählen. | ✔ |
| Gespeicherte Daten vor/nach identisch (Buchungen, Summen, Abwesenheiten) | identisch | identisch | ✔ |

### RR-01 · Testkonten sind den Geschäftsrollen zugeordnet — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| nora.keller hat Rolle | Mitarbeit | Mitarbeit | ✔ |
| luca.meier hat Rolle | Mitarbeit | Mitarbeit | ✔ |
| samira.frei hat Rolle | Projektleitung | Projektleitung | ✔ |
| mara.vogel hat Rolle | Projektleitung | Projektleitung | ✔ |
| jonas.baumann hat Rolle | Entwicklungsleitung | Entwicklungsleitung | ✔ |
| elena.rossi hat Rolle | HR | HR | ✔ |
| andrea.schmid hat Rolle | Administration | Administration | ✔ |

### RR-02 · Jede Rolle liest das eigene Zeitkonto — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| mitarbeit: GET /api/state | 200 | 200 | ✔ |
| mitarbeit: angezeigte Person = angemeldete Person | 1 | 1 | ✔ |
| mitarbeit2: GET /api/state | 200 | 200 | ✔ |
| mitarbeit2: angezeigte Person = angemeldete Person | 2 | 2 | ✔ |
| projektleitung: GET /api/state | 200 | 200 | ✔ |
| projektleitung: angezeigte Person = angemeldete Person | 3 | 3 | ✔ |
| projektleitung2: GET /api/state | 200 | 200 | ✔ |
| projektleitung2: angezeigte Person = angemeldete Person | 6 | 6 | ✔ |
| entwicklungsleitung: GET /api/state | 200 | 200 | ✔ |
| entwicklungsleitung: angezeigte Person = angemeldete Person | 7 | 7 | ✔ |
| hr: GET /api/state | 200 | 200 | ✔ |
| hr: angezeigte Person = angemeldete Person | 5 | 5 | ✔ |
| administration: GET /api/state | 200 | 200 | ✔ |
| administration: angezeigte Person = angemeldete Person | 4 | 4 | ✔ |
| Mitarbeit sieht in der Personenauswahl nur sich selbst | 1 | 1 | ✔ |

### RR-03 · Fremdes Personenjournal: nur HR und Administration — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| mitarbeit liest Journal von luca.meier | 403 | 403 | ✔ |
| projektleitung liest Journal von luca.meier | 403 | 403 | ✔ |
| entwicklungsleitung liest Journal von luca.meier | 403 | 403 | ✔ |
| hr liest Journal von luca.meier | 200 | 200 | ✔ |
| hr: richtige Person geliefert | 2 | 2 | ✔ |
| administration liest Journal von luca.meier | 200 | 200 | ✔ |
| administration: richtige Person geliefert | 2 | 2 | ✔ |

### RR-04 · Projektstunden: Projektleitung nur zugewiesene, Entwicklungsleitung/Admin alle Projekte — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| mitarbeit: GET project-report | 403 | 403 | ✔ |
| hr: GET project-report | 403 | 403 | ✔ |
| projektleitung: GET project-report | 200 | 200 | ✔ |
| projektleitung: sichtbare Projekte = zugewiesene Projekte | 1 | 1 | ✔ |
| projektleitung: Gesamtsumme = Summe der sichtbaren Projekte | 0 | 0 | ✔ |
| projektleitung: Beteiligte enthalten nur id, name, minuten (keine Absenzgründe/Löhne) |  |  | ✔ |
| projektleitung2: GET project-report | 200 | 200 | ✔ |
| projektleitung2: sichtbare Projekte = zugewiesene Projekte | 2 | 2 | ✔ |
| projektleitung2: Gesamtsumme = Summe der sichtbaren Projekte | 0 | 0 | ✔ |
| projektleitung2: Beteiligte enthalten nur id, name, minuten (keine Absenzgründe/Löhne) |  |  | ✔ |
| entwicklungsleitung: GET project-report | 200 | 200 | ✔ |
| entwicklungsleitung: alle Projekte sichtbar (auch ohne Buchungen) | 3 | 3 | ✔ |
| entwicklungsleitung: Gesamtsumme = Summe aller Projekte | 0 | 0 | ✔ |
| administration: GET project-report | 200 | 200 | ✔ |
| administration: alle Projekte sichtbar (auch ohne Buchungen) | 3 | 3 | ✔ |
| administration: Gesamtsumme = Summe aller Projekte | 0 | 0 | ✔ |

### RR-05 · HR-Stundenliste und Lohnblätter: nur HR und Administration — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| mitarbeit: GET /api/hr/hours | 403 | 403 | ✔ |
| mitarbeit: GET fremdes Lohnblatt | 403 | 403 | ✔ |
| mitarbeit: PUT fremdes Lohnblatt | 403 | 403 | ✔ |
| projektleitung: GET /api/hr/hours | 403 | 403 | ✔ |
| projektleitung: GET fremdes Lohnblatt | 403 | 403 | ✔ |
| projektleitung: PUT fremdes Lohnblatt | 403 | 403 | ✔ |
| entwicklungsleitung: GET /api/hr/hours | 403 | 403 | ✔ |
| entwicklungsleitung: GET fremdes Lohnblatt | 403 | 403 | ✔ |
| entwicklungsleitung: PUT fremdes Lohnblatt | 403 | 403 | ✔ |
| hr: GET /api/hr/hours | 200 | 200 | ✔ |
| hr: Stundenliste enthält luca.meier | enthalten | 50 Zeilen | ✔ |
| hr: GET fremdes Lohnblatt | 200 | 200 | ✔ |
| administration: GET /api/hr/hours | 200 | 200 | ✔ |
| administration: Stundenliste enthält luca.meier | enthalten | 50 Zeilen | ✔ |
| administration: GET fremdes Lohnblatt | 200 | 200 | ✔ |

### RR-06 · Fremde Buchungen können weder geändert noch gelöscht werden — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Eigentümerin bucht | 204 | 204 | ✔ |
| mitarbeit: PUT fremde Buchung abgewiesen | 403 oder 400 | 400 Buchung nicht gefunden. | ✔ |
| mitarbeit: DELETE fremde Buchung abgewiesen | 403 oder 400 | 400 Buchung nicht gefunden. | ✔ |
| projektleitung: PUT fremde Buchung abgewiesen | 403 oder 400 | 400 Buchung nicht gefunden. | ✔ |
| projektleitung: DELETE fremde Buchung abgewiesen | 403 oder 400 | 400 Buchung nicht gefunden. | ✔ |
| entwicklungsleitung: PUT fremde Buchung abgewiesen | 403 oder 400 | 400 Buchung nicht gefunden. | ✔ |
| entwicklungsleitung: DELETE fremde Buchung abgewiesen | 403 oder 400 | 400 Buchung nicht gefunden. | ✔ |
| hr: PUT fremde Buchung abgewiesen | 403 oder 400 | 400 Buchung nicht gefunden. | ✔ |
| hr: DELETE fremde Buchung abgewiesen | 403 oder 400 | 400 Buchung nicht gefunden. | ✔ |
| administration: PUT fremde Buchung abgewiesen | 403 oder 400 | 400 Buchung nicht gefunden. | ✔ |
| administration: DELETE fremde Buchung abgewiesen | 403 oder 400 | 400 Buchung nicht gefunden. | ✔ |
| Buchung der Eigentümerin unverändert | {"id":2109,"day":"2026-12-01","fromMin":360,"toMin":420,"pause":0,"projectId":1,"project":"Kundenportal","note":"AT202612191918-c967-RR6"} | {"id":2109,"day":"2026-12-01","fromMin":360,"toMin":420,"pause":0,"projectId":1,"project":"Kundenportal","note":"AT202612191918-c967-RR6"} | ✔ |
| Aufräumen | 204 | 204 | ✔ |

### RR-07 · Verwaltungsfunktionen (Konten, Pensen, Projekte, Leitung) nur für Administration — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| mitarbeit: POST /api/people | 403 | 403 | ✔ |
| projektleitung: POST /api/people | 403 | 403 | ✔ |
| entwicklungsleitung: POST /api/people | 403 | 403 | ✔ |
| hr: POST /api/people | 403 | 403 | ✔ |
| administration: POST /api/people (berechtigt, Validierung greift) | 400 | 400 | ✔ |
| mitarbeit: POST /api/projects | 403 | 403 | ✔ |
| projektleitung: POST /api/projects | 403 | 403 | ✔ |
| entwicklungsleitung: POST /api/projects | 403 | 403 | ✔ |
| hr: POST /api/projects | 403 | 403 | ✔ |
| administration: POST /api/projects (berechtigt, Validierung greift) | 400 | 400 | ✔ |
| mitarbeit: PUT /api/projects/{id}/lead | 403 | 403 | ✔ |
| projektleitung: PUT /api/projects/{id}/lead | 403 | 403 | ✔ |
| entwicklungsleitung: PUT /api/projects/{id}/lead | 403 | 403 | ✔ |
| hr: PUT /api/projects/{id}/lead | 403 | 403 | ✔ |
| administration: PUT /api/projects/{id}/lead (berechtigt, Validierung greift) | 400 | 400 | ✔ |
| mitarbeit: POST /api/people/{id}/plan | 403 | 403 | ✔ |
| projektleitung: POST /api/people/{id}/plan | 403 | 403 | ✔ |
| entwicklungsleitung: POST /api/people/{id}/plan | 403 | 403 | ✔ |
| hr: POST /api/people/{id}/plan | 403 | 403 | ✔ |
| administration: POST /api/people/{id}/plan (berechtigt, Validierung greift) | 400 | 400 | ✔ |
| Keine Konten angelegt | 50 | 50 | ✔ |
| Keine Projekte angelegt/Leitungen unverändert | [{"id":2,"name":"Betrieb & Support","leadId":6},{"id":3,"name":"Interne Weiterbildung","leadId":8},{"id":1,"name":"Kundenportal","leadId":3}] | [{"id":2,"name":"Betrieb & Support","leadId":6},{"id":3,"name":"Interne Weiterbildung","leadId":8},{"id":1,"name":"Kundenportal","leadId":3}] | ✔ |

### RR-08 · Abwesenheitsanträge: nur HR/Administration entscheiden, Person zieht eigenen Antrag zurück — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| mitarbeit: Antrag bewilligen | 403 | 403 | ✔ |
| mitarbeit: fremden Antrag zurückziehen | 403 | 403 | ✔ |
| projektleitung: Antrag bewilligen | 403 | 403 | ✔ |
| projektleitung: fremden Antrag zurückziehen | 403 | 403 | ✔ |
| entwicklungsleitung: Antrag bewilligen | 403 | 403 | ✔ |
| entwicklungsleitung: fremden Antrag zurückziehen | 403 | 403 | ✔ |
| hr: unzulässiger Statuswechsel (berechtigt, fachlich abgewiesen): HTTP-Status | 400 | 400 | ✔ |
| hr: unzulässiger Statuswechsel (berechtigt, fachlich abgewiesen): Meldung nennt «Statuswechsel» | enthält «Statuswechsel» | Dieser Statuswechsel ist nicht möglich. | ✔ |
| administration: unzulässiger Statuswechsel (berechtigt, fachlich abgewiesen): HTTP-Status | 400 | 400 | ✔ |
| administration: unzulässiger Statuswechsel (berechtigt, fachlich abgewiesen): Meldung nennt «Statuswechsel» | enthält «Statuswechsel» | Dieser Statuswechsel ist nicht möglich. | ✔ |
| Status weiterhin «Beantragt» | Beantragt | Beantragt | ✔ |
| Antragstellerin zieht zurück | 204 | 204 | ✔ |
| Status «Zurückgezogen» | Zurückgezogen | Zurückgezogen | ✔ |

### RR-09 · HR bearbeitet keine eigenen HR-Vorgänge (Antrag, Monatsabschluss, Lohnblatt) — NICHT BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| HR beantragt eigene Abwesenheit | 204 | 204 | ✔ |
| HR bewilligt eigenen Antrag | 403 | 403 | ✔ |
| Administration ist für HR-Antrag berechtigt (fachliche Abweisung 400 statt 403) | 400 | 400 | ✔ |
| HR zieht eigenen Antrag zurück | 204 | 204 | ✔ |
| HR schliesst eigenen Monat ab | 403 | 403 | ✔ |
| HR bearbeitet eigenes Lohnblatt → 403 erwartet (Pflichtenheft: eigene HR-Vorgänge durch Administration) | 403 | 400 Lohnmodell unbekannt. | ✘ |
| HR öffnet eigenes Lohnblatt wieder → 403 erwartet | 403 | 400 Kein definitives Lohnblatt vorhanden. | ✘ |

### RR-10 · Ohne Anmeldung kein Zugriff — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| GET /api/state | 401 | 401 | ✔ |
| GET /api/hr/hours?month=2026-11 | 401 | 401 | ✔ |
| GET /api/project-report?month=2026-11 | 401 | 401 | ✔ |
| POST /api/entries | 401 | 401 | ✔ |

### SI-01 · Sitzungs-Cookie: HttpOnly, SameSite=Strict (bei HTTPS Secure) — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| HttpOnly | gesetzt | gesetzt | ✔ |
| SameSite=Strict | gesetzt | gesetzt | ✔ |
| Max-Age 12 h | Max-Age=43200 | max-age=43200 | ✔ |
| Secure (Zugriff über HTTPS) | gesetzt | gesetzt | ✔ |
| Nach Abmelden kein Zugriff | 401 | 401 | ✔ |

### SI-02 · Schreibzugriffe nur mit X-Tempus-Kopfzeile und gleicher Herkunft — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Ohne Kopfzeile X-Tempus | 403 | 403 | ✔ |
| Mit fremder Herkunft (Origin) | 403 | 403 | ✔ |
| Keine Buchung entstanden | keine | keine | ✔ |

### SI-03 · Sicherheitskopfzeilen: kein Browsercache für API, Einbettung gesperrt — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Cache-Control | no-store | no-store | ✔ |
| X-Content-Type-Options | nosniff | nosniff | ✔ |
| CSP frame-ancestors 'none' | frame-ancestors 'none' | default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self' | ✔ |

### SI-04 · Anmeldebegrenzung nach 10 Fehlversuchen (ohne bestehendes Konto) — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Versuche 1–10 → 401 | true | true | ✔ |
| 11. Versuch: HTTP-Status | 429 | 429 | ✔ |
| 11. Versuch: Meldung nennt «Anmeldeversuche» | enthält «Anmeldeversuche» | Zu viele Anmeldeversuche. In zwei Minuten erneut versuchen. | ✔ |

### SI-05 · Falsches Passwort: verständliche Meldung ohne Hinweis auf existierende Logins — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Bestehender Login, falsches Passwort: HTTP-Status | 401 | 401 | ✔ |
| Bestehender Login, falsches Passwort: Meldung nennt «Login oder Passwort» | enthält «Login oder Passwort» | Login oder Passwort stimmt nicht. | ✔ |
| Gleiche Meldung für unbekannten Login | Login oder Passwort stimmt nicht. | Login oder Passwort stimmt nicht. | ✔ |

### AB-01 · Teilzeit: Soll, Gutschrift, Monatsdifferenz und Saldo stimmen mit Nachrechnung überein — BESTANDEN

- Person luca.meier, Wochenplan 288,288,288,288,288,0,0 (60 %), Monat 2026-12

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Soll bis Stichtag (nachgerechnet aus Wochenplan) | 4032 | 4032 | ✔ |
| Bezahlte Gutschrift (nachgerechnet) | 0 | 0 | ✔ |
| Monatsvorschau Soll ganzer Monat | 6624 | 6624 | ✔ |
| Arbeitszeit = Summe Nettominuten der Buchungen | 0 | 0 | ✔ |
| Monatsdifferenz = Arbeit + Gutschrift − Soll | -4032 | -4032 | ✔ |
| Endsaldo = Vortrag + Monatsdifferenz | -4598 | -4598 | ✔ |
| Vortrag 2026-12 = Endsaldo 2026-11 | -566 | -566 | ✔ |
| HR-Stundenliste zeigt denselben Saldo wie das persönliche Zeitkonto | -4598 | -4598 | ✔ |

### AB-02 · Projektsumme und Monatstotal nach Erfassung und Korrektur — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Erfassung 08:00–12:30/30 auf Projekt A | 204 | 204 | ✔ |
| Monatstotal +240 | 240 | 240 | ✔ |
| Projekt A Summe +240 (Entwicklungsleitung) | 240 | 240 | ✔ |
| Projekt A Beitrag der Person +240 | 240 | 240 | ✔ |
| Gesamtsumme aller Projekte +240 | 240 | 240 | ✔ |
| Korrektur auf 08:00–11:00 ohne Pause | 204 | 204 | ✔ |
| Monatstotal nach Korrektur +180 | 180 | 180 | ✔ |
| Projekt A nach Korrektur +180 | 180 | 180 | ✔ |
| Saldo nach Korrektur +180 | 180 | 180 | ✔ |
| Korrektur Projektwechsel A → B | 204 | 204 | ✔ |
| Projekt A wieder auf Ausgangswert | 0 | 0 | ✔ |
| Projekt B +180 | 180 | 180 | ✔ |
| Gesamtsumme +180 (unverändert durch Projektwechsel) | 180 | 180 | ✔ |
| Monatstotal unverändert +180 | 180 | 180 | ✔ |
| HR-Stundenliste Arbeit = persönliches Monatstotal | 180 | 180 | ✔ |

### AB-03 · Teilzeit: Arbeit an planfreiem Tag erhöht den Gleitzeitsaldo — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Buchung 08:00–10:00 an planfreiem Tag 2026-12-05 | 204 | 204 | ✔ |
| Soll des Tages | 0 | 0 | ✔ |
| Tagesdifferenz +120 | 120 | 120 | ✔ |
| Saldo +120 | 120 | 120 | ✔ |
| Soll unverändert | 4032 | 4032 | ✔ |

### AB-04 · Monatsabrechnung mit Ferien: Gutschrift = Tagesplan, Differenz 0 — BESTANDEN

- Tag 2026-12-02, Tagesplan 288 min, Art Ferien

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Antrag gestellt | 204 | 204 | ✔ |
| Beantragte (nicht bewilligte) Abwesenheit verändert den Saldo nicht | -4298 | -4298 | ✔ |
| HR bewilligt | 204 | 204 | ✔ |
| Tageszeile Art | Ferien | Ferien | ✔ |
| Tages-Soll | 288 | 288 | ✔ |
| Tages-Gutschrift | 288 | 288 | ✔ |
| Tagesdifferenz | 0 | 0 | ✔ |
| Saldoveränderung | 288 | 288 | ✔ |
| HR widerruft (Aufräumen) | 204 | 204 | ✔ |
| Nach Widerruf Saldo wie vorher | -4298 | -4298 | ✔ |

### AB-05 · Monatsabrechnung mit Krankheit: Gutschrift = Tagesplan — BESTANDEN

- Tag 2026-12-02, Tagesplan 288 min, Art Krankheit

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Antrag gestellt | 204 | 204 | ✔ |
| Beantragte (nicht bewilligte) Abwesenheit verändert den Saldo nicht | -4298 | -4298 | ✔ |
| HR bewilligt | 204 | 204 | ✔ |
| Tageszeile Art | Krankheit | Krankheit | ✔ |
| Tages-Soll | 288 | 288 | ✔ |
| Tages-Gutschrift | 288 | 288 | ✔ |
| Tagesdifferenz | 0 | 0 | ✔ |
| Saldoveränderung | 288 | 288 | ✔ |
| HR widerruft (Aufräumen) | 204 | 204 | ✔ |
| Nach Widerruf Saldo wie vorher | -4298 | -4298 | ✔ |

### AB-06 · Gleitzeitabbau: Soll bleibt, keine Gutschrift (Differenz −Tagesplan) — BESTANDEN

- Tag 2026-12-02, Tagesplan 288 min, Art Gleitzeitabbau

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Antrag gestellt | 204 | 204 | ✔ |
| Beantragte (nicht bewilligte) Abwesenheit verändert den Saldo nicht | -4298 | -4298 | ✔ |
| HR bewilligt | 204 | 204 | ✔ |
| Tageszeile Art | Gleitzeitabbau | Gleitzeitabbau | ✔ |
| Tages-Soll | 288 | 288 | ✔ |
| Tages-Gutschrift | 0 | 0 | ✔ |
| Tagesdifferenz | -288 | -288 | ✔ |
| Saldoveränderung | 0 | 0 | ✔ |
| HR widerruft (Aufräumen) | 204 | 204 | ✔ |
| Nach Widerruf Saldo wie vorher | -4298 | -4298 | ✔ |

### AB-07 · Unbezahlter Urlaub: Soll 0, unbezahlte Stunden in HR-Liste — BESTANDEN

- Tag 2026-12-02, Tagesplan 288 min, Art Unbezahlter Urlaub

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Antrag gestellt | 204 | 204 | ✔ |
| Beantragte (nicht bewilligte) Abwesenheit verändert den Saldo nicht | -4298 | -4298 | ✔ |
| HR bewilligt | 204 | 204 | ✔ |
| Tageszeile Art | Unbezahlter Urlaub | Unbezahlter Urlaub | ✔ |
| Tages-Soll | 0 | 0 | ✔ |
| Tages-Gutschrift | 0 | 0 | ✔ |
| Tagesdifferenz | 0 | 0 | ✔ |
| Saldoveränderung | 288 | 288 | ✔ |
| HR-Stundenliste: unbezahlte Minuten | 288 | 288 | ✔ |
| HR widerruft (Aufräumen) | 204 | 204 | ✔ |
| Nach Widerruf Saldo wie vorher | -4298 | -4298 | ✔ |

### AB-08 · Bewilligung bei bestehender Arbeitsbuchung im Zeitraum wird verhindert — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Antrag auf gebuchten Tag | 204 | 204 | ✔ |
| Bewilligung: HTTP-Status | 400 | 400 | ✔ |
| Bewilligung: Meldung nennt «Arbeitsbuchungen» | enthält «Arbeitsbuchungen» | Im Zeitraum bestehen Arbeitsbuchungen. Zuerst durch die betreffende Person klären lassen. | ✔ |
| Antrag zurückziehen (Aufräumen) | 204 | 204 | ✔ |

### AB-09 · Aufräumen: Ausgangszustand der Abrechnung wiederhergestellt — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Saldo wie vor dem Test | -4598 | -4598 | ✔ |
| Gesamtsumme Projekte wie vor dem Test | 0 | 0 | ✔ |

### LP-01 · 43 Personen melden sich gleichzeitig an und buchen je 5× parallel (Lesen/Schreiben/Kontrolle) — NICHT BESTANDEN

- Testtag 2026-12-18, Zeitfenster 00:00–01:15, Monat 2026-12
- login: n=43, Median 14436 ms, p95 23023 ms, max 24132 ms
- lesen: n=410, Median 201 ms, p95 10105 ms, max 13483 ms
- schreiben: n=205, Median 125 ms, p95 1491 ms, max 7143 ms
- bericht: n=10, Median 270 ms, p95 2227 ms, max 2227 ms
- Gesamtdauer Lastphase 43478 ms, 14 Anfragen/s
- Fehler: Login rafael.costa: 0 \| Login martina.mueller: 0 \| florian.baer lesen 0 \| manuel.ziegler lesen 0 \| nico.wenger lesen 0 \| celine.favre lesen 0 \| tobias.faessler lesen 0 \| linda.ackermann lesen 0 \| enzo.ricci lesen 0 \| levin.ammann lesen 0 \| selina.buechel lesen 0 \| amelie.dubois lesen 0 \| simon.rueegg lesen 0 \| adrian.moser lesen 0 \| nadine.wyss lesen 0

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Alle Anmeldungen erfolgreich | 43 | 41 | ✘ |
| Anmeldung p95 ≤ 3000 ms | ≤ 3000 | 23023 | ✘ |
| Lesen p95 ≤ 1000 ms | ≤ 1000 | 10105 | ✘ |
| Schreiben p95 ≤ 1500 ms | ≤ 1500 | 1491 | ✔ |
| Auswertungen (HR-Liste, Projektbericht) p95 ≤ 3000 ms | ≤ 3000 | 2227 | ✔ |
| Keine Einzelanfrage über 5000 ms | ≤ 5000 | 24132 | ✘ |
| Fehler/Abbrüche (Status ≠ 2xx, Netzwerkfehler, fehlende Buchungen) | 0 | 19 | ✘ |
| Kein Datenverlust: alle bestätigten Buchungen gespeichert | 0 | 0 | ✔ |
| Gespeicherte Lastbuchungen gesamt | 205 | 205 | ✔ |

### LP-02 · Zeitgleiche überlappende Buchungen derselben Person: höchstens eine bleibt bestehen — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Genau eine Anfrage erfolgreich | 1 | 1 | ✔ |
| Übrige mit Meldung «überschneidet» abgewiesen | 9 | 9 | ✔ |
| Genau eine Buchung im Intervall gespeichert | 1 | 1 | ✔ |

### LP-03 · Aufräumen nach Last: alle Testbuchungen entfernt, keine Restdaten — FEHLER

- 206 Testbuchungen gelöscht (parallel)
- Ausnahme: Error: state 2026-12 für matteo.deluca: HTTP 0 TypeError: fetch failed     at Client.stand (file:///C:/Users/Einrichtung-BYOD/OneDrive%20-%20Kt.%20SG%20BLD/M347/tempus/Softwaretest/Automatisiert/api-tests/lib.mjs:61:33)     at processTicksAndRejections (node:internal/process/task_queues:105:5)     at runNextTicks (node:internal/process/task_queues:69:3)     at process.processImmediate (node:internal/timers:453:9)     at async Promise.all (index 31)     at async file:///C:/Users/Einrichtung-BYOD/OneDrive%20-%20Kt.%20SG%20BLD/M347/tempus/Softwaretest/Automatisiert/api-tests/tempus-tests.mjs:748:18     at async Protokoll.fall (file:///C:/Users/Einrichtung-BYOD/OneDrive%20-%20Kt.%20SG%20BLD/M347/tempus/Softwaretest/Automatisiert/api-tests/lib.mjs:83:11)     at async suiteLast (file:///C:/Users/Einrichtung-BYOD/OneDrive%20-%20Kt.%20SG%20BLD/M347/tempus/Softwaretest/Automatisiert/api-tests/tempus-tests.mjs:745:3)     at async file:///C:/Users/Einrichtung-BYOD/OneDrive%20-%20Kt.%20SG%20BLD/M347/tempus/Softwaretest/Automatisiert/api-tests/tempus-tests.mjs:762:18

