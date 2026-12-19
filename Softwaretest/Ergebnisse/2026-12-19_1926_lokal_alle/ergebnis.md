# Testlauf AT202612191826-8759

| Angabe | Wert |
|---|---|
| lauf | AT202612191826-8759 |
| umgebung | lokal |
| baseUrl | http://127.0.0.1:5184 |
| start | 2026-12-19T18:26:29.592Z |
| node | v22.19.0 |
| sha256_tempus.js | fe03e9264b4702ee |
| sha256_tempus.css | e19ac689c8c28ca9 |
| sha256_index.html | 5fa03a6817e0fbdb |
| server | Kestrel |
| serverDatum | Sat, 19 Dec 2026 18:26:29 GMT |
| quellstandLokal | 009b57c |
| arbeitsverzeichnisSauber | false |
| ende | 2026-12-19T18:27:36.086Z |

**Ergebnis:** 57 Fälle · 55 bestanden · 2 nicht bestanden · 0 blockiert · 0 Fehler

| ID | Risiko | Testfall | Status | Prüfungen | Dauer |
|---|---|---|---|---|---|
| ZE-01 | R1 | Arbeitszeit erfassen: 08:00–12:30, 30 min Pause ergibt 240 Minuten in Journal und Projektsumme | BESTANDEN | 9/9 | 40 ms |
| ZE-02 | R1 | Mehrere Buchungen pro Tag, direkt anschliessend und mit Ende 24:00 | BESTANDEN | 4/4 | 18 ms |
| ZE-03 | R1 | Arbeitszeit ändern (Zeit, Pause, Projekt) und neu berechnen | BESTANDEN | 11/11 | 18 ms |
| ZE-04 | R1 | Korrekte Buchungen bleiben gespeichert (neue Sitzung, nach Fehleingabe) | BESTANDEN | 4/4 | 54 ms |
| ZE-05 | R1 | Eigene Buchungen löschen stellt Ausgangszustand wieder her | BESTANDEN | 4/4 | 22 ms |
| ZE-06 | R1 | Stempeluhr: starten, Doppelstart abweisen, verwerfen, starten/stoppen ergibt Buchung | BESTANDEN | 16/16 | 61097 ms |
| FE-01 | R4 | Fehleingabe: Ende vor Beginn | BESTANDEN | 4/4 | 26 ms |
| FE-02 | R4 | Fehleingabe: Pause so lang wie die Anwesenheit (Grenzwert) | BESTANDEN | 4/4 | 17 ms |
| FE-03 | R4 | Fehleingabe: Negative Pause | BESTANDEN | 3/3 | 19 ms |
| FE-04 | R4 | Fehleingabe: Überschneidung mit gespeicherter Buchung | BESTANDEN | 3/3 | 20 ms |
| FE-05 | R4 | Fehleingabe: Datum in der Zukunft (morgen) | BESTANDEN | 3/3 | 17 ms |
| FE-06 | R4 | Fehleingabe: Datum vor dem Eintritt | BESTANDEN | 3/3 | 22 ms |
| FE-07 | R4 | Fehleingabe: Ungültiges Kalenderdatum 30. Februar | BESTANDEN | 3/3 | 23 ms |
| FE-08 | R4 | Fehleingabe: Jahr ausserhalb 2000–2099 | BESTANDEN | 4/4 | 25 ms |
| FE-09 | R4 | Fehleingabe: Zeitformat 25:00 | BESTANDEN | 3/3 | 16 ms |
| FE-10 | R4 | Fehleingabe: Notiz mit 301 Zeichen (Grenzwert +1) | BESTANDEN | 3/3 | 17 ms |
| FE-11 | R4 | Fehleingabe: Unbekanntes Projekt | BESTANDEN | 3/3 | 16 ms |
| FE-12 | R4 | Fehleingabe: Pause als Text statt Zahl (Typfehler) | NICHT BESTANDEN | 2/3 | 25 ms |
| FE-13 | R4 | Fehleingabe: Korrektur mit zu langer Pause an gespeicherter Buchung | BESTANDEN | 3/3 | 14 ms |
| FE-14 | R4 | Fehleingabe: Abwesenheit mit umgekehrtem Zeitraum | BESTANDEN | 4/4 | 25 ms |
| FE-15 | R4 | Fehleingabe: Unbekannte Abwesenheitsart | BESTANDEN | 3/3 | 15 ms |
| FE-16 | R4 | Fehleingabe: Leeres Datum (Pflichtfeld) | BESTANDEN | 3/3 | 18 ms |
| RR-01 | R3 | Testkonten sind den Geschäftsrollen zugeordnet | BESTANDEN | 7/7 | 341 ms |
| RR-02 | R3 | Jede Rolle liest das eigene Zeitkonto | BESTANDEN | 15/15 | 46 ms |
| RR-03 | R3 | Fremdes Personenjournal: nur HR und Administration | BESTANDEN | 7/7 | 25 ms |
| RR-04 | R3 | Projektstunden: Projektleitung nur zugewiesene, Entwicklungsleitung/Admin alle Projekte | BESTANDEN | 16/16 | 54 ms |
| RR-05 | R3 | HR-Stundenliste und Lohnblätter: nur HR und Administration | BESTANDEN | 15/15 | 177 ms |
| RR-06 | R3 | Fremde Buchungen können weder geändert noch gelöscht werden | BESTANDEN | 13/13 | 74 ms |
| RR-07 | R3 | Verwaltungsfunktionen (Konten, Pensen, Projekte, Leitung) nur für Administration | BESTANDEN | 22/22 | 108 ms |
| RR-08 | R3 | Abwesenheitsanträge: nur HR/Administration entscheiden, Person zieht eigenen Antrag zurück | BESTANDEN | 13/13 | 96 ms |
| RR-09 | R3 | HR bearbeitet keine eigenen HR-Vorgänge (Antrag, Monatsabschluss, Lohnblatt) | NICHT BESTANDEN | 5/9 | 109 ms |
| RR-10 | R3 | Ohne Anmeldung kein Zugriff | BESTANDEN | 4/4 | 12 ms |
| SI-01 | R3 | Sitzungs-Cookie: HttpOnly, SameSite=Strict (bei HTTPS Secure) | BESTANDEN | 4/4 | 66 ms |
| SI-02 | R3 | Schreibzugriffe nur mit X-Tempus-Kopfzeile und gleicher Herkunft | BESTANDEN | 3/3 | 35 ms |
| SI-03 | R3 | Sicherheitskopfzeilen: kein Browsercache für API, Einbettung gesperrt | BESTANDEN | 3/3 | 8 ms |
| SI-04 | R3 | Anmeldebegrenzung nach 10 Fehlversuchen (ohne bestehendes Konto) | BESTANDEN | 3/3 | 58 ms |
| SI-05 | R3 | Falsches Passwort: verständliche Meldung ohne Hinweis auf existierende Logins | BESTANDEN | 3/3 | 63 ms |
| AB-01 | R2 | Teilzeit: Soll, Gutschrift, Monatsdifferenz und Saldo stimmen mit Nachrechnung überein | BESTANDEN | 8/8 | 58 ms |
| AB-02 | R2 | Projektsumme und Monatstotal nach Erfassung und Korrektur | BESTANDEN | 15/15 | 103 ms |
| AB-03 | R2 | Teilzeit: Arbeit an planfreiem Tag erhöht den Gleitzeitsaldo | BESTANDEN | 5/5 | 17 ms |
| AB-04 | R2 | Monatsabrechnung mit Ferien: Gutschrift = Tagesplan, Differenz 0 | BESTANDEN | 10/10 | 45 ms |
| AB-05 | R2 | Monatsabrechnung mit Krankheit: Gutschrift = Tagesplan | BESTANDEN | 10/10 | 42 ms |
| AB-06 | R2 | Gleitzeitabbau: Soll bleibt, keine Gutschrift (Differenz −Tagesplan) | BESTANDEN | 10/10 | 37 ms |
| AB-07 | R2 | Unbezahlter Urlaub: Soll 0, unbezahlte Stunden in HR-Liste | BESTANDEN | 11/11 | 83 ms |
| AB-08 | R2 | Bewilligung bei bestehender Arbeitsbuchung im Zeitraum wird verhindert | BESTANDEN | 4/4 | 27 ms |
| AB-09 | R2 | Aufräumen: Ausgangszustand der Abrechnung wiederhergestellt | BESTANDEN | 2/2 | 26 ms |
| AS-01 | R2 | Testperson 60 % anlegen (Eintritt 2026-11-01, Wochenplan Mo/Di/Do 8 h) | BESTANDEN | 4/4 | 113 ms |
| AS-02 | R2 | Monatsabrechnung 2026-11 mit Teilzeit, Ferien, Krankheit, Gleitzeitabbau und unbezahltem Urlaub (nachgerechnete Sollwerte) | BESTANDEN | 14/14 | 135 ms |
| AS-03 | R2 | Nachträgliche Korrektur: Projektsumme (Projektleitung/Entwicklungsleitung) und Monatstotal | BESTANDEN | 7/7 | 42 ms |
| AS-04 | R2 | Monatsabschluss sperrt Korrekturen, gespeicherte Daten bleiben erhalten | BESTANDEN | 11/11 | 42 ms |
| AS-05 | R2 | Lohnblatt Stundenlohn CHF 30.00 auf 2520 min (Arbeit + bezahlte Gutschrift), Zulage 20, Abzüge 35 | BESTANDEN | 15/15 | 41 ms |
| AS-06 | R2 | Wiederöffnung: Lohnblatt → Zeitmonat → Korrektur wieder möglich | BESTANDEN | 9/9 | 52 ms |
| SI-06 | R3 | Passwortwechsel: Validierung und Ungültigkeit bestehender Sitzungen | BESTANDEN | 9/9 | 358 ms |
| RR-11 | R3 | Leitungswechsel wirkt sofort auf Projektberichte (F16) | BESTANDEN | 4/4 | 24 ms |
| LP-01 | R5 | 50 Personen melden sich gleichzeitig an und buchen je 5× parallel (Lesen/Schreiben/Kontrolle) | BESTANDEN | 9/9 | 1273 ms |
| LP-02 | R5 | Zeitgleiche überlappende Buchungen derselben Person: höchstens eine bleibt bestehen | BESTANDEN | 3/3 | 24 ms |
| LP-03 | R5 | Aufräumen nach Last: alle Testbuchungen entfernt, keine Restdaten | BESTANDEN | 1/1 | 481 ms |

## Einzelergebnisse

### ZE-01 · Arbeitszeit erfassen: 08:00–12:30, 30 min Pause ergibt 240 Minuten in Journal und Projektsumme — BESTANDEN

- Person nora, Monat 2026-12, Tag 2026-12-01, Projekt Kundenportal

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| POST /api/entries Status | 204 | 204 | ✔ |
| Antwortzeit ≤ 1000 ms | ≤ 1000 ms | 29 ms | ✔ |
| Buchung im Journal vorhanden | vorhanden | #1897 | ✔ |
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
| Gleiche Buchungs-ID bleibt bestehen | #1897 | vorhanden | ✔ |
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
| Saldo wie vor dem Test | -8040 | -8040 | ✔ |
| Löschung protokolliert | Eintrag «gelöscht» | Arbeitszeit gelöscht · 2026-12-01, Buchung 1899 | ✔ |

### ZE-06 · Stempeluhr: starten, Doppelstart abweisen, verwerfen, starten/stoppen ergibt Buchung — BESTANDEN

- Warte 61 Sekunden auf eine volle Minute …

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Start Status | 204 | 204 | ✔ |
| Status «läuft» (timer gesetzt) | timer gesetzt | {"day":"2026-12-19","fromMin":1166,"projectId":1,"note":"AT202612191826-8759-ZE-uhr"} | ✔ |
| Zweiter Start: HTTP-Status | 400 | 400 | ✔ |
| Zweiter Start: Meldung nennt «läuft bereits» | enthält «läuft bereits» | Stempeluhr läuft bereits. | ✔ |
| Verwerfen Status | 204 | 204 | ✔ |
| Nach Verwerfen keine Uhr | null | null | ✔ |
| Verwerfen erzeugt keine Buchung | 0 | 0 | ✔ |
| Neustart Status | 204 | 204 | ✔ |
| Stoppen vor einer vollen Minute: HTTP-Status | 400 | 400 | ✔ |
| Stoppen vor einer vollen Minute: Meldung nennt «Minute» | enthält «Minute» | Mindestens eine volle Zeitminute abwarten oder die Uhr verwerfen. | ✔ |
| Stoppen Status | 204 | 204 | ✔ |
| Buchung aus Stempeluhr vorhanden | vorhanden | 2026-12-19 19:26–19:27 | ✔ |
| Buchung beginnt bei gespeicherter Startzeit | 1166 | 1166 | ✔ |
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

- Meldung: «Eingabe konnte nicht gelesen werden.»

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abweisung: HTTP-Status | 400 | 400 | ✔ |
| Abweisung: Meldung nennt «Pause» | enthält «Pause» | Eingabe konnte nicht gelesen werden. | ✘ |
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
| nora hat Rolle | Mitarbeit | Mitarbeit | ✔ |
| luca hat Rolle | Mitarbeit | Mitarbeit | ✔ |
| samira hat Rolle | Projektleitung | Projektleitung | ✔ |
| mara hat Rolle | Projektleitung | Projektleitung | ✔ |
| jonas hat Rolle | Entwicklungsleitung | Entwicklungsleitung | ✔ |
| hr hat Rolle | HR | HR | ✔ |
| admin hat Rolle | Administration | Administration | ✔ |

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
| mitarbeit liest Journal von luca | 403 | 403 | ✔ |
| projektleitung liest Journal von luca | 403 | 403 | ✔ |
| entwicklungsleitung liest Journal von luca | 403 | 403 | ✔ |
| hr liest Journal von luca | 200 | 200 | ✔ |
| hr: richtige Person geliefert | 2 | 2 | ✔ |
| administration liest Journal von luca | 200 | 200 | ✔ |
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
| projektleitung2: sichtbare Projekte = zugewiesene Projekte | 2,3 | 2,3 | ✔ |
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
| hr: Stundenliste enthält luca | enthalten | 50 Zeilen | ✔ |
| hr: GET fremdes Lohnblatt | 200 | 200 | ✔ |
| administration: GET /api/hr/hours | 200 | 200 | ✔ |
| administration: Stundenliste enthält luca | enthalten | 50 Zeilen | ✔ |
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
| Buchung der Eigentümerin unverändert | {"id":1897,"day":"2026-12-01","fromMin":360,"toMin":420,"pause":0,"projectId":1,"project":"Kundenportal","note":"AT202612191826-8759-RR6"} | {"id":1897,"day":"2026-12-01","fromMin":360,"toMin":420,"pause":0,"projectId":1,"project":"Kundenportal","note":"AT202612191826-8759-RR6"} | ✔ |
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
| Keine Projekte angelegt/Leitungen unverändert | [{"id":2,"name":"Betrieb & Support","leadId":6},{"id":3,"name":"Interne Weiterbildung","leadId":6},{"id":1,"name":"Kundenportal","leadId":3}] | [{"id":2,"name":"Betrieb & Support","leadId":6},{"id":3,"name":"Interne Weiterbildung","leadId":6},{"id":1,"name":"Kundenportal","leadId":3}] | ✔ |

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
| HR speichert gültigen Entwurf des eigenen Lohnblatts 2026-11 → 403 erwartet | 403 | 204  | ✘ |
| Kein selbst erstelltes Lohnblatt gespeichert | kein Lohnblatt | Lohnblatt gespeichert: Grundlohn CHF 99999, erstellt von Elena Rossi | ✘ |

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

- Person luca, Wochenplan 480,480,0,480,0,0,0 (60 %), Monat 2026-12

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Soll bis Stichtag (nachgerechnet aus Wochenplan) | 3840 | 3840 | ✔ |
| Bezahlte Gutschrift (nachgerechnet) | 0 | 0 | ✔ |
| Monatsvorschau Soll ganzer Monat | 6720 | 6720 | ✔ |
| Arbeitszeit = Summe Nettominuten der Buchungen | 0 | 0 | ✔ |
| Monatsdifferenz = Arbeit + Gutschrift − Soll | -3840 | -3840 | ✔ |
| Endsaldo = Vortrag + Monatsdifferenz | -4770 | -4770 | ✔ |
| Vortrag 2026-12 = Endsaldo 2026-11 | -930 | -930 | ✔ |
| HR-Stundenliste zeigt denselben Saldo wie das persönliche Zeitkonto | -4770 | -4770 | ✔ |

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
| Buchung 08:00–10:00 an planfreiem Tag 2026-12-02 | 204 | 204 | ✔ |
| Soll des Tages | 0 | 0 | ✔ |
| Tagesdifferenz +120 | 120 | 120 | ✔ |
| Saldo +120 | 120 | 120 | ✔ |
| Soll unverändert | 3840 | 3840 | ✔ |

### AB-04 · Monatsabrechnung mit Ferien: Gutschrift = Tagesplan, Differenz 0 — BESTANDEN

- Tag 2026-12-03, Tagesplan 480 min, Art Ferien

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Antrag gestellt | 204 | 204 | ✔ |
| Beantragte (nicht bewilligte) Abwesenheit verändert den Saldo nicht | -4470 | -4470 | ✔ |
| HR bewilligt | 204 | 204 | ✔ |
| Tageszeile Art | Ferien | Ferien | ✔ |
| Tages-Soll | 480 | 480 | ✔ |
| Tages-Gutschrift | 480 | 480 | ✔ |
| Tagesdifferenz | 0 | 0 | ✔ |
| Saldoveränderung | 480 | 480 | ✔ |
| HR widerruft (Aufräumen) | 204 | 204 | ✔ |
| Nach Widerruf Saldo wie vorher | -4470 | -4470 | ✔ |

### AB-05 · Monatsabrechnung mit Krankheit: Gutschrift = Tagesplan — BESTANDEN

- Tag 2026-12-03, Tagesplan 480 min, Art Krankheit

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Antrag gestellt | 204 | 204 | ✔ |
| Beantragte (nicht bewilligte) Abwesenheit verändert den Saldo nicht | -4470 | -4470 | ✔ |
| HR bewilligt | 204 | 204 | ✔ |
| Tageszeile Art | Krankheit | Krankheit | ✔ |
| Tages-Soll | 480 | 480 | ✔ |
| Tages-Gutschrift | 480 | 480 | ✔ |
| Tagesdifferenz | 0 | 0 | ✔ |
| Saldoveränderung | 480 | 480 | ✔ |
| HR widerruft (Aufräumen) | 204 | 204 | ✔ |
| Nach Widerruf Saldo wie vorher | -4470 | -4470 | ✔ |

### AB-06 · Gleitzeitabbau: Soll bleibt, keine Gutschrift (Differenz −Tagesplan) — BESTANDEN

- Tag 2026-12-03, Tagesplan 480 min, Art Gleitzeitabbau

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Antrag gestellt | 204 | 204 | ✔ |
| Beantragte (nicht bewilligte) Abwesenheit verändert den Saldo nicht | -4470 | -4470 | ✔ |
| HR bewilligt | 204 | 204 | ✔ |
| Tageszeile Art | Gleitzeitabbau | Gleitzeitabbau | ✔ |
| Tages-Soll | 480 | 480 | ✔ |
| Tages-Gutschrift | 0 | 0 | ✔ |
| Tagesdifferenz | -480 | -480 | ✔ |
| Saldoveränderung | 0 | 0 | ✔ |
| HR widerruft (Aufräumen) | 204 | 204 | ✔ |
| Nach Widerruf Saldo wie vorher | -4470 | -4470 | ✔ |

### AB-07 · Unbezahlter Urlaub: Soll 0, unbezahlte Stunden in HR-Liste — BESTANDEN

- Tag 2026-12-03, Tagesplan 480 min, Art Unbezahlter Urlaub

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Antrag gestellt | 204 | 204 | ✔ |
| Beantragte (nicht bewilligte) Abwesenheit verändert den Saldo nicht | -4470 | -4470 | ✔ |
| HR bewilligt | 204 | 204 | ✔ |
| Tageszeile Art | Unbezahlter Urlaub | Unbezahlter Urlaub | ✔ |
| Tages-Soll | 0 | 0 | ✔ |
| Tages-Gutschrift | 0 | 0 | ✔ |
| Tagesdifferenz | 0 | 0 | ✔ |
| Saldoveränderung | 480 | 480 | ✔ |
| HR-Stundenliste: unbezahlte Minuten | 480 | 480 | ✔ |
| HR widerruft (Aufräumen) | 204 | 204 | ✔ |
| Nach Widerruf Saldo wie vorher | -4470 | -4470 | ✔ |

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
| Saldo wie vor dem Test | -4770 | -4770 | ✔ |
| Gesamtsumme Projekte wie vor dem Test | 0 | 0 | ✔ |

### AS-01 · Testperson 60 % anlegen (Eintritt 2026-11-01, Wochenplan Mo/Di/Do 8 h) — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Konto angelegt | 204 | 204 | ✔ |
| Anmeldung Testperson | 204 | 204 | ✔ |
| Eintritt | 2026-11-01 | 2026-11-01 | ✔ |
| Anfangssaldo | 0 | 0 | ✔ |

### AS-02 · Monatsabrechnung 2026-11 mit Teilzeit, Ferien, Krankheit, Gleitzeitabbau und unbezahltem Urlaub (nachgerechnete Sollwerte) — BESTANDEN

- Plantage im Monat: 13 × 480 min; Ferien 2026-11-05–2026-11-09 (960 min Plan), Krankheit 2026-11-16, Gleitzeitabbau 2026-11-10, unbezahlt 2026-11-12
- Erwartet: Soll 5760 (96:00), Gutschrift 1440 (24:00), Arbeit 1170 (19:30), Differenz -3150 (−52:30)

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Alle Buchungen/Anträge angenommen | true | true | ✔ |
| HR bewilligt alle 4 Anträge | 4 | 4 | ✔ |
| Vortrag | 0 | 0 | ✔ |
| Arbeitszeit | 1170 | 1170 | ✔ |
| Bezahlte Gutschrift (Ferien + Krankheit) | 1440 | 1440 | ✔ |
| Soll (unbezahlter Tag = 0) | 5760 | 5760 | ✔ |
| Monatsdifferenz | -3150 | -3150 | ✔ |
| Endsaldo | -3150 | -3150 | ✔ |
| Gleitzeitabbau-Tag: Differenz −480 | -480 | -480 | ✔ |
| Ferientag: Differenz 0 | 0 | 0 | ✔ |
| HR-Stundenliste: unbezahlte Minuten | 480 | 480 | ✔ |
| HR-Stundenliste: Saldo | -3150 | -3150 | ✔ |
| HR-Stundenliste: Status offen | false | false | ✔ |
| Folgemonat übernimmt Endsaldo als Vortrag | -3150 | -3150 | ✔ |

### AS-03 · Nachträgliche Korrektur: Projektsumme (Projektleitung/Entwicklungsleitung) und Monatstotal — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Korrektur Tag 2 auf 08:00–16:30/30 (480 statt 570) | 204 | 204 | ✔ |
| Monatstotal nach Korrektur | 1080 | 1080 | ✔ |
| Beitrag Person im Projekt (Entwicklungsleitung) | 960 | 960 | ✔ |
| Projektsumme −90 | -90 | -90 | ✔ |
| Gesamtsumme −90 | -90 | -90 | ✔ |
| Projektleitung sieht denselben Beitrag | 960 | 960 | ✔ |
| Projektleitung: Projektsumme −90 | -90 | -90 | ✔ |

### AS-04 · Monatsabschluss sperrt Korrekturen, gespeicherte Daten bleiben erhalten — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Abschluss laufender Monat: HTTP-Status | 400 | 400 | ✔ |
| Abschluss laufender Monat: Meldung nennt «vergangene» | enthält «vergangene» | Nur vollständig vergangene Monate können abgeschlossen werden. | ✔ |
| HR schliesst Monat ab | 204 | 204 | ✔ |
| Status abgeschlossen | true | true | ✔ |
| Korrektur im abgeschlossenen Monat: HTTP-Status | 400 | 400 | ✔ |
| Korrektur im abgeschlossenen Monat: Meldung nennt «abgeschlossenen Monat» | enthält «abgeschlossenen Monat» | Der Zeitraum enthält einen abgeschlossenen Monat. | ✔ |
| Löschen im abgeschlossenen Monat: HTTP-Status | 400 | 400 | ✔ |
| Löschen im abgeschlossenen Monat: Meldung nennt «abgeschlossenen Monat» | enthält «abgeschlossenen Monat» | Der Zeitraum enthält einen abgeschlossenen Monat. | ✔ |
| Neue Buchung im abgeschlossenen Monat: HTTP-Status | 400 | 400 | ✔ |
| Neue Buchung im abgeschlossenen Monat: Meldung nennt «abgeschlossenen Monat» | enthält «abgeschlossenen Monat» | Der Zeitraum enthält einen abgeschlossenen Monat. | ✔ |
| Daten unverändert | {"e":[{"id":1897,"day":"2026-11-02","fromMin":480,"toMin":1020,"pause":60,"projectId":1,"project":"Kundenportal","note":"AS Tag 1"},{"id":1898,"day":"2026-11-03","fromMin":480,"toMin":990,"pause":30,"projectId":1,"project":"Kundenportal","note":"AS Tag 2"},{"id":1899,"day":"2026-11-04","fromMin":480,"toMin":600,"pause":0,"projectId":2,"project":"Betrieb & Support","note":"AS planfrei"}],"s":{"carry":0,"actual":1080,"target":5760,"credit":1440,"planned":5760,"delta":-3240,"balance":-3240},"a":[{"id":9,"owner":51,"von":"2026-11-16","bis":"2026-11-16","kind":"Krankheit","status":"Bewilligt","note":"AS"},{"id":11,"owner":51,"von":"2026-11-12","bis":"2026-11-12","kind":"Unbezahlter Urlaub","status":"Bewilligt","note":"AS"},{"id":10,"owner":51,"von":"2026-11-10","bis":"2026-11-10","kind":"Gleitzeitabbau","status":"Bewilligt","note":"AS"},{"id":8,"owner":51,"von":"2026-11-05","bis":"2026-11-09","kind":"Ferien","status":"Bewilligt","note":"AS"}]} | {"e":[{"id":1897,"day":"2026-11-02","fromMin":480,"toMin":1020,"pause":60,"projectId":1,"project":"Kundenportal","note":"AS Tag 1"},{"id":1898,"day":"2026-11-03","fromMin":480,"toMin":990,"pause":30,"projectId":1,"project":"Kundenportal","note":"AS Tag 2"},{"id":1899,"day":"2026-11-04","fromMin":480,"toMin":600,"pause":0,"projectId":2,"project":"Betrieb & Support","note":"AS planfrei"}],"s":{"carry":0,"actual":1080,"target":5760,"credit":1440,"planned":5760,"delta":-3240,"balance":-3240},"a":[{"id":9,"owner":51,"von":"2026-11-16","bis":"2026-11-16","kind":"Krankheit","status":"Bewilligt","note":"AS"},{"id":11,"owner":51,"von":"2026-11-12","bis":"2026-11-12","kind":"Unbezahlter Urlaub","status":"Bewilligt","note":"AS"},{"id":10,"owner":51,"von":"2026-11-10","bis":"2026-11-10","kind":"Gleitzeitabbau","status":"Bewilligt","note":"AS"},{"id":8,"owner":51,"von":"2026-11-05","bis":"2026-11-09","kind":"Ferien","status":"Bewilligt","note":"AS"}]} | ✔ |

### AS-05 · Lohnblatt Stundenlohn CHF 30.00 auf 2520 min (Arbeit + bezahlte Gutschrift), Zulage 20, Abzüge 35 — BESTANDEN

- Erwartet: Grundlohn 1260.00, Brutto 1280.00, Netto 1245.00

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Betrag mit 3 Dezimalstellen: HTTP-Status | 400 | 400 | ✔ |
| Betrag mit 3 Dezimalstellen: Meldung nennt «zwei Dezimalstellen» | enthält «zwei Dezimalstellen» | Ungültiger Geldbetrag. Maximal zwei Dezimalstellen verwenden. | ✔ |
| Abzüge > Brutto: HTTP-Status | 400 | 400 | ✔ |
| Abzüge > Brutto: Meldung nennt «übersteigen» | enthält «übersteigen» | Abzüge oder Korrekturen übersteigen den Bruttolohn. | ✔ |
| Definitiv speichern | 204 | 204 | ✔ |
| Minuten | 2520 | 2520 | ✔ |
| Grundlohn | 1260 | 1260 | ✔ |
| Brutto | 1280 | 1280 | ✔ |
| Abzüge | 35 | 35 | ✔ |
| Netto | 1245 | 1245 | ✔ |
| Bearbeitende Person | Elena Rossi | Elena Rossi | ✔ |
| Definitives Lohnblatt überschreiben: HTTP-Status | 400 | 400 | ✔ |
| Definitives Lohnblatt überschreiben: Meldung nennt «wieder öffnen» | enthält «wieder öffnen» | Das definitive Lohnblatt zuerst wieder öffnen. | ✔ |
| Monat öffnen trotz definitivem Lohnblatt: HTTP-Status | 400 | 400 | ✔ |
| Monat öffnen trotz definitivem Lohnblatt: Meldung nennt «Lohnblatt» | enthält «Lohnblatt» | HR muss zuerst das definitive Lohnblatt wieder öffnen. | ✔ |

### AS-06 · Wiederöffnung: Lohnblatt → Zeitmonat → Korrektur wieder möglich — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Lohnblatt wieder öffnen | 204 | 204 | ✔ |
| Zeitmonat wieder öffnen | 204 | 204 | ✔ |
| Korrektur wieder möglich | 204 | 204 | ✔ |
| Monatstotal nach erneuter Korrektur | 1110 | 1110 | ✔ |
| Entwurf Monatslohn CHF 5000 speichern | 204 | 204 | ✔ |
| Monatslohn: Grundlohn = Betrag | 5000 | 5000 | ✔ |
| Monatslohn: Brutto mit negativer Korrektur | 4749.5 | 4749.5 | ✔ |
| Entwurf rechnet aktuelle Stunden neu | 2550 | 2550 | ✔ |
| Änderungsprotokoll enthält Abschluss, Lohnblatt und Wiederöffnung | alle Vorgänge | Lohnblatt 2026-11 als Entwurf gespeichert \| Arbeitszeit korrigiert · 2026-11-03 08:00–17:00, 30 min Pause \| Monat 2026-11 wieder geöffnet \| Definitives Lohnblatt 2026-11 wieder geöffnet \| Lohnblatt 2026-11 definitiv gespeichert \| Monat 2026-11 abgeschlossen \| Arbeitszeit korrigiert · 2026-11-03 08:0 | ✔ |

### SI-06 · Passwortwechsel: Validierung und Ungültigkeit bestehender Sitzungen — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Falsches altes Passwort: HTTP-Status | 400 | 400 | ✔ |
| Falsches altes Passwort: Meldung nennt «Bisheriges Passwort» | enthält «Bisheriges Passwort» | Bisheriges Passwort stimmt nicht. | ✔ |
| Zu kurzes neues Passwort: HTTP-Status | 400 | 400 | ✔ |
| Zu kurzes neues Passwort: Meldung nennt «10 bis 128» | enthält «10 bis 128» | Passwort benötigt 10 bis 128 Zeichen. | ✔ |
| Gültiger Wechsel | 204 | 204 | ✔ |
| Bisherige Sitzung 1 ungültig | 401 | 401 | ✔ |
| Bisherige Sitzung 2 ungültig | 401 | 401 | ✔ |
| Altes Passwort abgewiesen | 401 | 401 | ✔ |
| Neues Passwort angenommen | 204 | 204 | ✔ |

### RR-11 · Leitungswechsel wirkt sofort auf Projektberichte (F16) — BESTANDEN

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Admin weist Projekt der zweiten Projektleitung zu | 204 | 204 | ✔ |
| Zweite Projektleitung sieht Projekt (auch Vormonat) | sichtbar |  | ✔ |
| Bisherige Projektleitung sieht Projekt nicht mehr | nicht sichtbar |  | ✔ |
| Zurücksetzen auf ursprüngliche Leitung | 204 | 204 | ✔ |

### LP-01 · 50 Personen melden sich gleichzeitig an und buchen je 5× parallel (Lesen/Schreiben/Kontrolle) — BESTANDEN

- Testtag 2026-12-18, Zeitfenster 00:00–01:15, Monat 2026-12
- login: n=50, Median 212 ms, p95 249 ms, max 252 ms
- lesen: n=500, Median 27 ms, p95 72 ms, max 137 ms
- schreiben: n=250, Median 67 ms, p95 124 ms, max 129 ms
- bericht: n=10, Median 24 ms, p95 130 ms, max 130 ms
- Gesamtdauer Lastphase 914 ms, 831 Anfragen/s

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Alle Anmeldungen erfolgreich | 50 | 50 | ✔ |
| Anmeldung p95 ≤ 3000 ms | ≤ 3000 | 249 | ✔ |
| Lesen p95 ≤ 1000 ms | ≤ 1000 | 72 | ✔ |
| Schreiben p95 ≤ 1500 ms | ≤ 1500 | 124 | ✔ |
| Auswertungen (HR-Liste, Projektbericht) p95 ≤ 3000 ms | ≤ 3000 | 130 | ✔ |
| Keine Einzelanfrage über 5000 ms | ≤ 5000 | 252 | ✔ |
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

- 251 Testbuchungen gelöscht (parallel)

| Prüfschritt | Soll | Ist | OK |
|---|---|---|---|
| Verbleibende Testbuchungen | 0 | 0 | ✔ |
