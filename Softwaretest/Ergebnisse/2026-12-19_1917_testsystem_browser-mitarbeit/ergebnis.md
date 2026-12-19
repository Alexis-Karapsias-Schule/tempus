# Testlauf BT-202612191817 · Testsystem · Browser-Skript Rolle Mitarbeit

| Angabe | Wert |
|---|---|
| Lauf | BT-202612191817 (Skript `Automatisiert/browser/testsystem-mitarbeit.js`) |
| Umgebung | Testsystem https://g08.ina3b.gbssg.ch (HTTPS, HTTP/2, Server Kestrel) |
| Zugang | bestehende Browsersitzung (Chrome, Windows 11), Person Nora Keller (`nora.keller`, Mitarbeit 100 %) |
| Version | Tempus 1.1.0, Quellstand 009b57c: SHA-256 der ausgelieferten Dateien identisch mit dem Repository (`tempus.js` fe03e9264b4702ee, `tempus.css` e19ac689c8c28ca9, `index.html` 5fa03a6817e0fbdb) |
| Start / Ende | 19.12.2026 19:17:50 / 19:17:54 (MEZ) |
| Ausgangszustand | Dezember 2026 ohne Buchungen, Saldo −126:20 (−7580 min), keine laufende Uhr |
| Endzustand | Dezember 2026 ohne Buchungen, Saldo −7580 min (wiederhergestellt), Antrag 02.12. «Zurückgezogen» |
| Testtage | 01.12.2026 (Buchungen), 02.12.2026 (Abwesenheitsantrag) |

**Ergebnis:** 14 Fälle · 13 bestanden · 1 nicht bestanden (BT-LP-02, Antwortzeit unter 30 parallelen Abrufen)

| ID | Testfall | Status | Prüfungen |
|---|---|---|---|
| BT-ZE-01 | Erfassen 08:00–12:30/30 → 240 min in Journal, Projektsumme, Saldo | BESTANDEN | 5/5 |
| BT-ZE-02 | Ändern auf 07:30–12:00/15, Projekt B → 255 min | BESTANDEN | 4/4 |
| BT-FE-01 | Fehleingabe Pause zu lang bei Korrektur – Daten bleiben erhalten | BESTANDEN | 3/3 |
| BT-FE-02 | Fehleingabe Überschneidung | BESTANDEN | 3/3 |
| BT-FE-03 | Fehleingabe Ende vor Beginn | BESTANDEN | 3/3 |
| BT-FE-04 | Fehleingabe Datum in der Zukunft | BESTANDEN | 3/3 |
| BT-FE-05 | Fehleingabe Zeitformat 7.30 | BESTANDEN | 3/3 |
| BT-FE-06 | Fehleingabe Notiz 301 Zeichen | BESTANDEN | 3/3 |
| BT-RR-01 | Mitarbeit: kein Zugriff auf fremde Daten und Verwaltungsfunktionen | BESTANDEN | 9/9 |
| BT-AB-01 | Beantragte Ferien verändern den Saldo nicht, Rückzug möglich | BESTANDEN | 7/7 |
| BT-LP-01 | 10 zeitgleiche überlappende Buchungen → genau eine gespeichert | BESTANDEN | 3/3 |
| BT-LP-02 | 30 parallele Abrufe des Zeitkontos | **NICHT BESTANDEN** | 1/2 |
| BT-ZE-03 | Stempeluhr: Start, Doppelstart abweisen, Verwerfen ohne Buchung | BESTANDEN | 7/7 |
| BT-ZE-04 | Aufräumen: alle Testbuchungen gelöscht, Saldo wie vorher | BESTANDEN | 4/4 |

## Einzelergebnisse (Ist-Werte)

```
BT-ZE-01 | BESTANDEN
  Status | 204 | 204 | OK
  Antwortzeit ≤ 1000 ms | ≤ 1000 ms | 61 ms | OK
  Nettominuten Journal | 240 | 240 | OK
  Projektsumme +240 | 240 | 240 | OK
  Saldo +240 | 240 | 240 | OK
BT-ZE-02 | BESTANDEN
  Status | 204 | 204 | OK
  Nettominuten | 255 | 255 | OK
  Projekt A zurück auf Ausgangswert | 0 | 0 | OK
  Projekt B +255 | 255 | 255 | OK
BT-FE-01 | BESTANDEN
  Status 400 | 400 | 400 | OK
  Meldung nennt «Pause» | Pause | Die Pause muss kürzer als die erfasste Zeit sein. | OK
  Daten vor/nach identisch | identisch | identisch | OK
BT-FE-02 | BESTANDEN
  Status 400 | 400 | 400 | OK
  Meldung nennt «überschneidet» | überschneidet | Dieser Zeitraum überschneidet sich mit einer Buchung. | OK
  Daten vor/nach identisch | identisch | identisch | OK
BT-FE-03 | BESTANDEN
  Status 400 | 400 | 400 | OK
  Meldung nennt «nach dem Beginn» | nach dem Beginn | Das Ende muss am selben Tag nach dem Beginn liegen. | OK
  Daten vor/nach identisch | identisch | identisch | OK
BT-FE-04 | BESTANDEN
  Status 400 | 400 | 400 | OK
  Meldung nennt «ausserhalb» | ausserhalb | Arbeitstag liegt ausserhalb des zulässigen Zeitraums. | OK
  Daten vor/nach identisch | identisch | identisch | OK
BT-FE-05 | BESTANDEN
  Status 400 | 400 | 400 | OK
  Meldung nennt «HH:mm» | HH:mm | Zeit bitte als HH:mm eingeben. | OK
  Daten vor/nach identisch | identisch | identisch | OK
BT-FE-06 | BESTANDEN
  Status 400 | 400 | 400 | OK
  Meldung nennt «300» | 300 | Text muss zwischen 0 und 300 Zeichen lang sein. | OK
  Daten vor/nach identisch | identisch | identisch | OK
BT-RR-01 | BESTANDEN
  GET fremdes Journal | 403 | 403 | OK
  GET HR-Stundenliste | 403 | 403 | OK
  GET Projektbericht | 403 | 403 | OK
  GET fremdes Lohnblatt | 403 | 403 | OK
  POST Monatsabschluss fremd | 403 | 403 | OK
  POST Projekt anlegen | 403 | 403 | OK
  POST Konto anlegen | 403 | 403 | OK
  Schreiben ohne X-Tempus-Kopfzeile | 403 | 403 | OK
  Personenauswahl enthält nur eigene Person | 1 | 1 | OK
BT-AB-01 | BESTANDEN
  Antrag | 204 | 204 | OK
  Status Beantragt | Beantragt | Beantragt | OK
  Saldo unverändert | -7325 | -7325 | OK
  Überschneidender Antrag abgewiesen | 400 | 400 | OK
  Eigenen Antrag bewilligen verboten | 403 | 403 | OK
  Zurückziehen | 204 | 204 | OK
  Status Zurückgezogen | Zurückgezogen | Zurückgezogen | OK
BT-LP-01 | BESTANDEN
  Erfolgreiche Anfragen | 1 | 1 | OK
  Abgewiesen mit «überschneidet» | 9 | 9 | OK
  Gespeicherte Buchungen im Intervall | 1 | 1 | OK
BT-LP-02 | NICHT BESTANDEN
  Alle Antworten 200 | true | true | OK
  p95 ≤ 1000 ms | ≤ 1000 ms | Median 572 ms, p95 1090 ms, max 1127 ms | X
BT-ZE-03 | BESTANDEN
  Start | 204 | 204 | OK
  Uhr läuft | läuft | (läuft – Anzeige im Skript damals fest auf «gestoppt», inzwischen korrigiert) | OK
  Doppelstart 400 | 400 | 400 | OK
  Meldung | läuft bereits | Stempeluhr läuft bereits. | OK
  Verwerfen | 204 | 204 | OK
  Uhr gestoppt | null | null | OK
  Keine Buchung entstanden | 2 | 2 | OK
BT-ZE-04 | BESTANDEN
  Löschen #2101 | 204 | 204 | OK
  Löschen #2102 | 204 | 204 | OK
  Saldo wie vor dem Test | -7580 | -7580 | OK
  Keine Testbuchungen mehr | 0 | 0 | OK
```

## Nachmessung zu BT-LP-02 (19.12.2026 19:18, gleiche Sitzung)

| Messung | Ergebnis |
|---|---|
| 10 Abrufe `GET /api/state?month=2026-12` nacheinander | 48, 38, 39, 39, 41, 40, 38, 38, 39, 44 ms |
| 6 Abrufe gleichzeitig | 41, 83, 117, 156, 187, 220 ms |
| 5 Abrufe November nacheinander | 47, 47, 67, 48, 36 ms |
| Protokoll | HTTP/2 (keine Begrenzung auf 6 Verbindungen im Browser) |

Auswertung: Einzelabrufe liegen bei rund 40 ms. Gleichzeitige Abrufe werden auf dem Testserver offensichtlich nacheinander verarbeitet (je rund 35 ms Zuwachs pro wartender Anfrage). Bei 30 gleichzeitigen Abrufen steigt die langsamste Antwort dadurch auf rund 1,1 s. Siehe Befund B-03 in `04_Fehlerberichte.md`.
