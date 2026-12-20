# Testprotokoll

Dieses Protokoll fasst alle tatsächlich ausgeführten Testläufe zusammen. Die vollständigen Einzelergebnisse (jede Prüfung mit Soll, Ist und Antwortzeit) stehen in den verlinkten Ergebnisordnern. Es werden nur Ergebnisse aufgeführt, die wirklich gemessen wurden; nicht ausgeführte Fälle sind ausdrücklich als solche markiert.

## 1. Testobjekt und Umgebungen

| Angabe | Wert |
|---|---|
| Testobjekt | Tempus 1.1.0, Quellstand `009b57c` («Tempus 1.1: Zeiterfassung mit Projektleitung, Entwicklungsleitung und Personalbüro») |
| Versionsnachweis Testsystem | Frontend identisch: SHA-256 (gekürzt) der ausgelieferten Dateien gleich wie im Repository (`tempus.js` fe03e9264b4702ee, `tempus.css` e19ac689c8c28ca9, `index.html` 5fa03a6817e0fbdb). Der Serverstand ist von aussen nicht direkt prüfbar. Indiz für denselben Stand (Abgleich am 20.12.2026): Alle Prüfschritte der Suiten ze, fe, rr, si und ab haben in T1 und T2 dasselbe Ergebnis (bestanden bzw. nicht bestanden, inkl. Rechteentscheide). Zahlenwerte unterscheiden sich nur dort, wo im Testsystem andere Personen mit anderem Wochenplan verwendet werden (z. B. Teilzeitperson 288 statt 480 min Tagesplan). Die abweichende Meldung bei FE-12 ist durch den Betriebsmodus erklärt (siehe T2). |
| T1 Testsystem | https://g08.ina3b.gbssg.ch (HTTPS, HTTP/2, Kestrel, Serverzeit MEZ). Browser-Skript und manuelle Tests über die bestehende Browsersitzung von Nora Keller (Mitarbeit); API-Suite mit `Testlauf-Testsystem.ps1`, Zugangsdaten vom Projektteam zur Laufzeit eingegeben |
| T2 lokal | 127.0.0.1:5184, gebaut mit .NET SDK 10.0.403, Daten jeweils frische Kopie von `Demodaten/tempus.sqlite3` (50 Personen, 3 Projekte, 1896 Buchungen 01.10.–25.11.2026, keine Abwesenheiten, Abschlüsse oder Lohnblätter). **Betriebsmodus:** Die lokalen Läufe starteten mit `dotnet run` und damit über die lokale, nicht versionierte Datei `Tempus.Web/Properties/launchSettings.json` im Modus `Development`. Das Testsystem und die ausgelieferte Windows-Version laufen im Modus `Production`. Am 20.12.2026 wurde nachgeprüft, dass sich das nur bei nicht lesbaren Eingaben auswirkt (FE-12, siehe B-02). Wer das Repository frisch klont, hat diese Datei nicht und testet lokal im Modus `Production`; FE-12 bleibt dabei «nicht bestanden». |
| Werkzeuge | xUnit 2.9.3 (.NET 10), Node.js 22.19.0 (ohne Zusatzpakete), Google Chrome (Windows 11), eingebetteter Chromium-Browser mit Geräteemulation |
| Testdatum | 19.12.2026, Nachstellung FE-12 im Modus `Production` am 20.12.2026 |

## 2. Übersicht der Testläufe

| Lauf | Zeit (MEZ) | Umgebung | Art | Fälle | Bestanden | Nicht bestanden | Ergebnisordner |
|---|---|---|---|---|---|---|---|
| Unit | 19:26 | lokal (Build) | Komponententests Tempus.Core (xUnit) | 51 | 51 | 0 | [2026-12-19_1926_unit](Ergebnisse/2026-12-19_1926_unit/unit-tests.trx) |
| AT202612191826-8759 | 19:26:29–19:27:36 | T2 lokal | API-Testsuite, alle Suiten | 57 | 55 | 2 (FE-12, RR-09) | [2026-12-19_1926_lokal_alle](Ergebnisse/2026-12-19_1926_lokal_alle/ergebnis.md) |
| BT-202612191817 | 19:17:50–19:17:54 | T1 Testsystem | Browser-Skript, Rolle Mitarbeit | 14 | 13 | 1 (BT-LP-02) | [2026-12-19_1917_testsystem_browser-mitarbeit](Ergebnisse/2026-12-19_1917_testsystem_browser-mitarbeit/ergebnis.md) |
| AT202612191918-c967 | 20:18:23–20:21:36 | T1 Testsystem | API-Testsuite ze, fe, rr, si, ab, lp (alle Rollen, 43 Lastkonten), gestartet vom Projektteam | 49 | 45 | 3 (FE-12, RR-09, LP-01) + 1 Fehler (LP-03) | [2026-12-19_2021_testsystem_ze+fe+rr+si+ab+lp](Ergebnisse/2026-12-19_2021_testsystem_ze+fe+rr+si+ab+lp/ergebnis.md) |
| AT202612191931-fd41 | 20:31:00–20:31:48 | T1 Testsystem | Restdatenkontrolle RD-01 (Suite rest), gestartet vom Projektteam | 1 | 1 | 0 | [2026-12-19_2031_testsystem_rest](Ergebnisse/2026-12-19_2031_testsystem_rest/ergebnis.md) |
| AT202612191925-3188 | 20:25 | T2 lokal | Kontrolllauf der angepassten Skripte: lp, rest (LP-03 nacheinander, neue Restdatenkontrolle RD-01) | 4 | 4 | 0 | [2026-12-19_2025_lokal_lp+rest](Ergebnisse/2026-12-19_2025_lokal_lp+rest/ergebnis.md) |
| Manuell | 19.12.2026 nachmittags/abends | T1 und T2 | manuelle Testfälle MT-01 bis MT-05 | 5 | 5 (MT-04 mit Hinweis) | 0 | [2026-12-19_1920_manuell](Ergebnisse/2026-12-19_1920_manuell/ergebnis.md) |

Gesamt (ohne den Kontrolllauf der Skripte): 177 ausgeführte Testfälle, davon 170 bestanden, 6 nicht bestanden und 1 mit Fehler abgebrochen (LP-03, durch RD-01 nachgeholt). Alle Abweichungen gehören zu den Befunden B-01, B-02 und B-03 in `04_Fehlerberichte.md`. Im Testsystem traten keine neuen Befundarten auf; die lokalen Befunde wurden dort bestätigt.

Der offizielle lokale Lauf wurde mit `Testlauf-lokal.ps1` gestartet (frische Datenkopie, Unit-Tests, Build, Start, API-Suite, Beenden). Vorher ausgeführte Probeläufe zur Entwicklung der Skripte zählen nicht als Nachweis; ihre Ordner wurden entfernt.

## 3. Komponententests (Unit)

51 Tests in `Automatisiert/Tempus.Core.Tests` (Gruppen UT-AZ-01 bis UT-AZ-12 für `Arbeitszeit`, UT-LO-01 bis UT-LO-07 für `Lohn`, teilweise als Datenreihen mit mehreren Fällen). Ergebnis: **51 bestanden, 0 fehlgeschlagen**. Nachweis: `unit-tests.trx`.

## 4. API-Testsuite lokal (Lauf AT202612191826-8759)

Rahmendaten: Node v22.19.0, Server Kestrel, Datei-Hashes wie oben, Quellstand 009b57c (Arbeitsverzeichnis nicht sauber, da der Ordner `Softwaretest/` selbst unversioniert ist; Anwendungscode unverändert).

| ID | Risiko | Testfall | Status | Prüfungen | Ist (Auszug) |
|---|---|---|---|---|---|
| ZE-01 | R1 | 08:00–12:30, 30 min Pause → 240 min in Journal und Projektsumme | BESTANDEN | 9/9 | Nora, 01.12.2026, Kundenportal |
| ZE-02 | R1 | Mehrere Buchungen pro Tag, direkt anschliessend, Ende 24:00 | BESTANDEN | 4/4 | |
| ZE-03 | R1 | Ändern von Zeit, Pause, Projekt, Neuberechnung | BESTANDEN | 11/11 | |
| ZE-04 | R1 | Korrekte Buchungen bleiben gespeichert (neue Sitzung, nach Fehleingabe) | BESTANDEN | 4/4 | |
| ZE-05 | R1 | Löschen stellt Ausgangszustand wieder her | BESTANDEN | 4/4 | |
| ZE-06 | R1 | Stempeluhr: Start, Doppelstart abgewiesen, Verwerfen, Start/Stopp → Buchung | BESTANDEN | 16/16 | 61 s Wartezeit für eine volle Minute |
| FE-01 | R4 | Ende vor Beginn | BESTANDEN | 4/4 | «Das Ende muss am selben Tag nach dem Beginn liegen.» |
| FE-02 | R4 | Pause = Anwesenheit (Grenzwert) | BESTANDEN | 4/4 | «Die Pause muss kürzer als die erfasste Zeit sein.» |
| FE-03 | R4 | Negative Pause | BESTANDEN | 3/3 | gleiche Meldung |
| FE-04 | R4 | Überschneidung | BESTANDEN | 3/3 | «Dieser Zeitraum überschneidet sich mit einer Buchung.» |
| FE-05 | R4 | Datum morgen | BESTANDEN | 3/3 | «Arbeitstag liegt ausserhalb des zulässigen Zeitraums.» |
| FE-06 | R4 | Datum vor Eintritt | BESTANDEN | 3/3 | gleiche Meldung |
| FE-07 | R4 | 30. Februar | BESTANDEN | 3/3 | «Bitte ein gültiges Datum zwischen 2000 und 2099 wählen.» |
| FE-08 | R4 | Jahr ausserhalb 2000–2099 | BESTANDEN | 4/4 | gleiche Meldung |
| FE-09 | R4 | Zeit 25:00 | BESTANDEN | 3/3 | «Zeit bitte als HH:mm eingeben.» |
| FE-10 | R4 | Notiz 301 Zeichen | BESTANDEN | 3/3 | «Text muss zwischen 0 und 300 Zeichen lang sein.» (Hinweis B-04) |
| FE-11 | R4 | Unbekanntes Projekt | BESTANDEN | 3/3 | «Projekt unbekannt.» |
| FE-12 | R4 | Pause als Text statt Zahl | **NICHT BESTANDEN** | 2/3 | Abgewiesen (400), Daten unverändert, aber Meldung «Eingabe konnte nicht gelesen werden.» nennt das Feld nicht → B-02 |
| FE-13 | R4 | Korrektur mit zu langer Pause | BESTANDEN | 3/3 | |
| FE-14 | R4 | Abwesenheit mit umgekehrtem Zeitraum | BESTANDEN | 4/4 | «Abwesenheitszeitraum ungültig.» |
| FE-15 | R4 | Unbekannte Abwesenheitsart | BESTANDEN | 3/3 | «Abwesenheitsart unbekannt.» |
| FE-16 | R4 | Leeres Datum | BESTANDEN | 3/3 | |
| RR-01 | R3 | Testkonten den Rollen zugeordnet | BESTANDEN | 7/7 | |
| RR-02 | R3 | Jede Rolle liest eigenes Zeitkonto | BESTANDEN | 15/15 | |
| RR-03 | R3 | Fremdes Journal nur HR und Administration | BESTANDEN | 7/7 | |
| RR-04 | R3 | Projektstunden: PL nur zugewiesene, EL/Admin alle | BESTANDEN | 16/16 | |
| RR-05 | R3 | HR-Stundenliste und Lohnblätter nur HR/Admin | BESTANDEN | 15/15 | |
| RR-06 | R3 | Fremde Buchungen weder ändern noch löschen | BESTANDEN | 13/13 | |
| RR-07 | R3 | Verwaltungsfunktionen nur Administration | BESTANDEN | 22/22 | |
| RR-08 | R3 | Anträge: nur HR/Admin entscheiden, Person zieht eigenen zurück | BESTANDEN | 13/13 | |
| RR-09 | R3 | HR bearbeitet keine eigenen HR-Vorgänge | **NICHT BESTANDEN** | 5/9 | Eigener Antrag und eigener Monatsabschluss korrekt gesperrt; eigenes Lohnblatt: 400 «Lohnmodell unbekannt.» statt 403, Wiederöffnen: 400 statt 403, gültiger Entwurf → 204 und gespeichert («erstellt von Elena Rossi») → B-01 |
| RR-10 | R3 | Ohne Anmeldung kein Zugriff | BESTANDEN | 4/4 | |
| RR-11 | R3 | Leitungswechsel wirkt sofort auf Projektberichte | BESTANDEN | 4/4 | |
| SI-01 | R3 | Cookie HttpOnly, SameSite=Strict | BESTANDEN | 4/4 | lokal HTTP, Secure nicht prüfbar |
| SI-02 | R3 | Schreiben nur mit X-Tempus und gleicher Herkunft | BESTANDEN | 3/3 | |
| SI-03 | R3 | Sicherheitskopfzeilen | BESTANDEN | 3/3 | |
| SI-04 | R3 | Anmeldebegrenzung nach 10 Fehlversuchen | BESTANDEN | 3/3 | |
| SI-05 | R3 | Meldung bei falschem Passwort ohne Login-Hinweis | BESTANDEN | 3/3 | |
| SI-06 | R3 | Passwortwechsel: Validierung, alte Sitzungen ungültig | BESTANDEN | 9/9 | |
| AB-01 | R2 | Teilzeit 60 %: Soll, Gutschrift, Differenz, Saldo | BESTANDEN | 8/8 | Luca, Wochenplan 480/480/0/480/0/0/0 |
| AB-02 | R2 | Projektsumme und Monatstotal nach Erfassung/Korrektur | BESTANDEN | 15/15 | |
| AB-03 | R2 | Arbeit an planfreiem Tag erhöht Saldo | BESTANDEN | 5/5 | |
| AB-04 | R2 | Ferien: Gutschrift = Tagesplan | BESTANDEN | 10/10 | 03.12., 480 min |
| AB-05 | R2 | Krankheit: Gutschrift = Tagesplan | BESTANDEN | 10/10 | |
| AB-06 | R2 | Gleitzeitabbau: Soll bleibt, keine Gutschrift | BESTANDEN | 10/10 | |
| AB-07 | R2 | Unbezahlter Urlaub: Soll 0, in HR-Liste | BESTANDEN | 11/11 | |
| AB-08 | R2 | Bewilligung bei bestehender Buchung verhindert | BESTANDEN | 4/4 | |
| AB-09 | R2 | Aufräumen Abrechnung | BESTANDEN | 2/2 | |
| AS-01 | R2 | Testperson 60 % anlegen | BESTANDEN | 4/4 | Eintritt 01.11.2026 |
| AS-02 | R2 | Monatsabrechnung Nov. 2026 mit allen Abwesenheitsarten | BESTANDEN | 14/14 | Soll 5760, Gutschrift 1440, Arbeit 1170, Differenz −3150 (wie Handrechnung) |
| AS-03 | R2 | Nachträgliche Korrektur in Projektsumme und Monatstotal | BESTANDEN | 7/7 | |
| AS-04 | R2 | Monatsabschluss sperrt Korrekturen | BESTANDEN | 11/11 | |
| AS-05 | R2 | Lohnblatt CHF 30.00 × 2520 min, Zulage 20, Abzüge 35 | BESTANDEN | 15/15 | Grundlohn 1260.00, Brutto 1280.00, Netto 1245.00 |
| AS-06 | R2 | Wiederöffnung Lohnblatt → Monat → Korrektur | BESTANDEN | 9/9 | |
| LP-01 | R5 | 50 Personen gleichzeitig, je 5 Buchungen parallel | BESTANDEN | 9/9 | Login p95 249 ms; Lesen n=500 p95 72 ms; Schreiben n=250 p95 124 ms; Bericht p95 130 ms; 914 ms Gesamtdauer, 0 Fehler |
| LP-02 | R5 | Zeitgleiche überlappende Buchungen derselben Person | BESTANDEN | 3/3 | genau 1 von 10 gespeichert |
| LP-03 | R5 | Aufräumen nach Last | BESTANDEN | 1/1 | 251 Testbuchungen gelöscht |

## 5. API-Testsuite im Testsystem (Lauf AT202612191918-c967)

Gestartet vom Projektteam mit `Testlauf-Testsystem.ps1` (Zugangsdaten verdeckt eingegeben, nicht gespeichert). Datei-Hashes identisch mit dem Repository. Das PowerShell-Fenster schloss sich nach dem Lauf selbst, weil das Skript über «Mit PowerShell ausführen» gestartet wurde; der Lauf selbst war vollständig, das Protokoll wurde geschrieben. Das Skript wartet seither am Ende auf Enter.

| Bereich | Ergebnis | Ist (Auszug) |
|---|---|---|
| ZE-01 bis ZE-06 | 6/6 bestanden | 240 min in Journal, Projektsumme und Saldo; Stempeluhr mit 61 s Wartezeit korrekt |
| FE-01 bis FE-16 | 15/16 bestanden | FE-12 **nicht bestanden**: 400 ohne Meldungstext (lokal allgemeiner Text) → B-02; Daten unverändert |
| RR-01 bis RR-10 | 9/10 bestanden | Rollenmatrix für Mitarbeit, Projektleitung, Entwicklungsleitung, HR und Administration im Testsystem eingehalten; RR-09 **nicht bestanden**: HR eigenes Lohnblatt 400 statt 403, Wiederöffnen 400 statt 403 → B-01 bestätigt |
| SI-01 bis SI-05 | 5/5 bestanden | Cookie HttpOnly, SameSite=Strict, **Secure**, Max-Age 43200; nach Abmelden 401 |
| AB-01 bis AB-09 | 9/9 bestanden | Teilzeit, alle Abwesenheitsarten, Projektsummen, Aufräumen; Ausgangszustand wiederhergestellt |
| LP-01 | **nicht bestanden** (4/9) | 43 Personen: Anmeldung p95 23,0 s (2 Abbrüche), Lesen p95 10,1 s, Schreiben p95 1,49 s, Auswertungen p95 2,2 s, max 24,1 s, 19 Fehler; kein Datenverlust (205/205 Buchungen gespeichert) → B-03 |
| LP-02 | bestanden | genau 1 von 10 zeitgleichen überlappenden Buchungen gespeichert |
| LP-03 | **Fehler** | 206 Testbuchungen gelöscht (= alle 205 Lastbuchungen + 1 aus LP-02); die parallele Schlusskontrolle brach mit Netzwerkfehler ab. Die Kontrolle wurde mit RD-01 (Lauf AT202612191931-fd41) nachgeholt: keine Restdaten |

**Restdatenkontrolle RD-01 (Lauf AT202612191931-fd41, 20:31):** BESTANDEN. Restdatenkontrolle: 50 Konten ohne Testbuchungen früherer Läufe. In den Monaten November und Dezember 2026 wurden 0 Testbuchungen gefunden (0 gelöscht), alle Konten waren anmeldbar. Damit ist bestätigt, dass nach LP-03 keine Testbuchungen im Testsystem zurückgeblieben sind.

Testdaten im Testsystem nach dem Lauf: Buchungen entfernt (siehe oben); Abwesenheitsanträge der Tests bleiben fachlich bedingt als «Zurückgezogen» bzw. «Widerrufen» im Verlauf.

## 6. Testsystem, Browser-Skript (Lauf BT-202612191817)

Ausgeführt mit `Automatisiert/browser/testsystem-mitarbeit.js` in der Entwicklerkonsole der angemeldeten Sitzung (Nora Keller). Ausgangszustand Dezember: 0 Buchungen, Saldo −7580 min. Endzustand: identisch; der Testantrag vom 02.12. bleibt als «Zurückgezogen» sichtbar (Anträge können fachlich nicht gelöscht werden).

| ID | Testfall | Status | Ist (Auszug) |
|---|---|---|---|
| BT-ZE-01 | Erfassen 08:00–12:30/30 | BESTANDEN | 240 min, Projekt +240, Saldo +240, 61 ms |
| BT-ZE-02 | Ändern auf 07:30–12:00/15, anderes Projekt | BESTANDEN | 255 min, Projektsummen umgebucht |
| BT-FE-01 bis 06 | Pause zu lang, Überschneidung, Ende vor Beginn, Zukunft, Format 7.30, Notiz 301 Zeichen | BESTANDEN | jeweils 400 mit sprechender Meldung, Daten unverändert |
| BT-RR-01 | Mitarbeit ohne Zugriff auf fremde Daten/Verwaltung | BESTANDEN | 9/9 Prüfungen, alle Zugriffe abgewiesen |
| BT-AB-01 | Beantragte Ferien ändern Saldo nicht, Rückzug | BESTANDEN | 7/7 |
| BT-LP-01 | 10 zeitgleiche überlappende Buchungen | BESTANDEN | genau 1 gespeichert |
| BT-LP-02 | 30 parallele Abrufe Zeitkonto | **NICHT BESTANDEN** | alle 200, Median 572 ms, p95 1090 ms (Soll ≤ 1000 ms), max 1127 ms → B-03 |
| BT-ZE-03 | Stempeluhr Start, Doppelstart, Verwerfen | BESTANDEN | 7/7 |
| BT-ZE-04 | Aufräumen | BESTANDEN | 0 Buchungen, Saldo wie vorher |

## 7. Manuelle Testfälle

Siehe [ergebnis.md](Ergebnisse/2026-12-19_1920_manuell/ergebnis.md) und Bildschirmfotos unter `Ergebnisse/Nachweise/`.

| ID | Situation | Status | Kurzbefund |
|---|---|---|---|
| MT-01 | Homeoffice (Testsystem): erfassen, ändern, löschen über Oberfläche | BESTANDEN | Saldo −126:20 → −122:20 → zurück, Änderungsprotokoll vollständig |
| MT-02 | Fehleingaben in der Oberfläche (Testsystem) | BESTANDEN | Meldungen im Dialog, gespeicherte Daten unverändert |
| MT-03 | Statusanzeigen und Monatsauswertung (Testsystem) | BESTANDEN | Status, Vortrag, Soll, Saldo, CSV-/Druck-Schaltflächen vorhanden (Inhalt der Exporte nicht geprüft). Nachweislücke: Beobachtung schriftlich festgehalten, kein Bildschirmfoto abgelegt |
| MT-04 | Unterwegs: Smartphone-Ansicht 375 × 812, Stempeluhr (lokal) | BESTANDEN mit Hinweis | Stempeluhr funktioniert; Tabelle angeschnitten → B-05 |
| MT-05 / ZE-07 | Neustart: Daten bleiben erhalten (lokal) | BESTANDEN | Hash vor/nach Neustart 5e55d2c4137f3a78; Sitzungen danach abgemeldet → B-06. Nachweislücke: Abgelegt ist nur der Stand vor dem Neustart (`persistenz-vorher.json`); das Vergleichsergebnis nach dem Neustart wurde nur in der Konsole angezeigt. Wiederholbar mit `persistenz-snapshot.mjs vergleichen` (README Abschnitt 4) |

## 8. Nicht ausgeführt

| Was | Grund | Nachholen mit |
|---|---|---|
| AS-01 bis AS-06 im Testsystem | Kontoanlage im gemeinsamen Testsystem bewusst nicht erlaubt (`kontoanlageErlaubt: false`) | nur lokal vorgesehen |
| Ablauf nach 12 h, Mitternacht (F05), Migration (Q08), Freigabe über HTTPS im Netzwerk (Q05), Windows-Paketstart (Q04) | siehe Testkonzept A9 | offene Punkte im Testbericht |

## 9. Nachtest

Es wurden keine Korrekturen am Anwendungscode vorgenommen (Rolle Testteam; das Testobjekt bleibt unverändert). Nach einer Korrektur von B-01 und B-02 sind RR-09 und FE-12 mit `Testlauf-lokal.ps1` und `Testlauf-Testsystem.ps1 -Suite rr,fe` erneut auszuführen; nach Anpassungen am Testserver BT-LP-02 und `-Suite lp,rest` im Testsystem.
