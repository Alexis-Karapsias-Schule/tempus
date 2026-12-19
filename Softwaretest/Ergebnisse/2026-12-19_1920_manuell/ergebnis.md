# Manuelle Testläufe vom 19.12.2026

Ausgeführt nach `02_Testfaelle.md`, Abschnitt «Manuelle Testfälle». Tester: Projektteam (Durchführung mit Claude-Unterstützung, Bildschirmfotos unter `Nachweise/`).

| Angabe | Wert |
|---|---|
| Version Testsystem | Tempus 1.1.0, Quellstand 009b57c (Datei-Hashes identisch, siehe Browser-Lauf) |
| Version lokal | Quellstand 009b57c, gebaut mit .NET SDK 10.0.403, Daten: Kopie `Demodaten/tempus.sqlite3` |
| Browser | Google Chrome (Windows 11, 1280 px Breite) für das Testsystem; eingebetteter Chromium-Browser mit Geräteemulation 375 × 812 px für die Mobilansicht |

| ID | Situation | Umgebung / Rolle | Status | Ist-Ergebnis | Nachweis |
|---|---|---|---|---|---|
| MT-01 | Homeoffice: Zeit über die Oberfläche erfassen, ändern, löschen | Testsystem über Internet (HTTPS), Nora Keller / Mitarbeit | BESTANDEN | Buchung 14.12. 08:00–12:30, 30 min, Kundenportal gespeichert; Meldung «Änderung gespeichert.»; Arbeitszeit 0:00 → 4:00, Saldo −126:20 → −122:20, Projekt Kundenportal 4:00 h. Korrektur Ende 12:00 → Journal netto 3:30. Löschen mit Bestätigungsdialog, danach 0 Buchungen und Saldo −7580 min wie vorher. Änderungsprotokoll zeigt «erfasst», «korrigiert», «gelöscht» mit Zeitstempel. | MT-01_Testsystem_Buchung_gespeichert.jpg, MT-01_Testsystem_Journal_nach_Korrektur.jpg, MT-01_Testsystem_Loeschen_Bestaetigung.jpg |
| MT-02 | Fehleingaben in der Oberfläche | Testsystem, Mitarbeit | BESTANDEN | Überschneidung 10:00–11:00: rote Meldung «Dieser Zeitraum überschneidet sich mit einer Buchung.» im Dialog, Eingaben bleiben stehen. 13:00–14:00 mit 90 min Pause: «Die Pause muss kürzer als die erfasste Zeit sein.» Gespeicherte Buchung unverändert (Journal nach Abbruch: nur die ursprüngliche Buchung). | MT-02_Testsystem_Meldung_Ueberschneidung.jpg, MT-02_Testsystem_Meldung_Pause.jpg |
| MT-03 | Statusanzeigen und Auswertung | Testsystem, Mitarbeit | BESTANDEN | Ansicht zeigt «NORA KELLER · DEZEMBER 2026», Journalstatus «Offen», Stempeluhr «Gestoppt». Monatsauswertung mit Vortrag −14:20, Arbeitszeit, bezahlten Abwesenheiten, Soll bis Stichtag 112:00, neuem Saldo −126:20, Soll ganzer Monat 184:00, Tageswerten (zukünftige Tage «offen»), Schaltflächen «CSV exportieren» und «Drucken», Änderungsprotokoll. | Beobachtung in dieser Zeile (kein Bildschirmfoto) |
| MT-04 | Unterwegs: Smartphone-Ansicht, Stempeluhr | lokal 127.0.0.1, Luca Meier / Mitarbeit 60 %, Ansicht 375 × 812 | BESTANDEN mit Hinweis | Navigation wird zur waagrecht scrollbaren Leiste, Kennzahlen zweispaltig, Formulare einspaltig. Einstempeln (Status «Läuft», «Seit 19.12.2026, 19:20 Uhr · Betrieb & Support»), nach über einer Minute «Zeit buchen» mit 0 min Pause → Status «Gestoppt», Buchung 19:20–19:21, Projekt Betrieb & Support 0:01 h. Hinweis: Tabelle «Letzte Buchungen» ist auf 375 px nur waagrecht scrollbar (Spalte Ende angeschnitten), siehe B-05. | MT-04_Mobil_Uebersicht.jpg, MT-04_Mobil_Stempeluhr_laeuft.jpg, MT-04_Mobil_Ausstempeln.jpg, MT-04_Mobil_Stempeluhr_gebucht.jpg |
| MT-05 | Büro: lokaler Betrieb, Daten bleiben nach Neustart erhalten (ZE-07) | lokal 127.0.0.1, Luca Meier | BESTANDEN | Datenstand Okt.–Dez. (13 + 11 + 1 Buchungen, Abwesenheiten, Summen) vor dem Beenden: Hash 5e55d2c4137f3a78. Prozess hart beendet, neu gestartet, gleicher Hash 5e55d2c4137f3a78 → identisch. Hinweis: Nach dem Neustart sind alle Sitzungen abgemeldet (Sitzungen nur im Arbeitsspeicher), siehe B-06. | persistenz-vorher.json (Hash vor dem Neustart), Vergleich gemäss Ist-Spalte |

