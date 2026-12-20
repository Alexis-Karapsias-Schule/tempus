# Testfälle Tempus 1.1.0

Jeder Testfall nennt Risiko, Rolle, Ausgangsdaten, Prüfschritte und Soll. Automatisierte Fälle sind im Code mit derselben ID umgesetzt (`Automatisiert/api-tests/tempus-tests.mjs`, `Automatisiert/Tempus.Core.Tests/*.cs`, `Automatisiert/browser/testsystem-mitarbeit.js`); dort sind alle Prüfschritte einzeln mit Soll- und Ist-Wert protokolliert. Rollen und Konten: siehe Testkonzept Kapitel 5. Ausführung: `README.md`.

Legende Umgebung: **T1** Testsystem, **T2** lokale Instanz. «Freier Tag» = vergangener Tag des laufenden Monats ohne Buchung und ohne Abwesenheit, vom Skript automatisch gewählt und im Protokoll genannt.

## 1 Zeiterfassung (R1)

| ID | Rolle / Umgebung | Ausgangsdaten | Prüfschritte | Soll |
|---|---|---|---|---|
| ZE-01 | Mitarbeit (`nora`) T1/T2 | Freier Tag T, Projekt A, Ausgangssaldo S0 | 1. POST Buchung T 08:00–12:30, Pause 30, Projekt A. 2. Zeitkonto lesen | 204; Antwortzeit ≤ 1 s; Journal netto 240 min; Tagesarbeit 240; Projektsumme A +240; Monatsarbeit +240; Saldo +240; Änderungsprotokoll «Arbeitszeit erfasst · T 08:00–12:30» |
| ZE-02 | Mitarbeit T1/T2 | wie ZE-01 | 1. Buchung 12:30–13:00 (direkt anschliessend). 2. Buchung 23:30–24:00 | beide 204; 3 Buchungen am Tag; Tagesarbeit 300 |
| ZE-03 | Mitarbeit T1/T2 | Buchung aus ZE-01 (ID x) | PUT x auf 07:30–12:00, Pause 15, Projekt B | 204; gleiche ID; Werte 450/720/15/B; netto 255; Projekt A −240, B +255; Monatsarbeit +15; Protokoll «korrigiert» |
| ZE-04 | Mitarbeit T1/T2 | Stand nach ZE-03 | 1. PUT x mit Pause 999. 2. Neue, zweite Sitzung anmelden und Zeitkonto lesen | 1. → 400; 2. Datenstand (Buchungen, Summen, Abwesenheiten) identisch, Pause von x weiterhin 15 |
| ZE-05 | Mitarbeit T1/T2 | 3 Testbuchungen | Alle Testbuchungen löschen | 3 × 204; Monatsarbeit und Saldo = S0; Protokoll «gelöscht» |
| ZE-06 | Mitarbeit T1/T2 | keine laufende Uhr, heute keine bewilligte Abwesenheit | 1. Uhr starten (Projekt, Notiz). 2. Zweiter Start. 3. Verwerfen. 4. Neu starten, sofort stoppen. 5. 61 s warten, stoppen (Pause 0). 6. Buchung löschen | 1. 204, Uhr läuft; 2. 400 «läuft bereits»; 3. 204, keine Uhr, keine Buchung; 4. 400 «Minute»; 5. 204, Buchung ab gespeicherter Startzeit, ≥ 1 min, Uhr gestoppt; 6. 204 |
| ZE-07 (MT-05) | Mitarbeit (`luca`) T2 | lokale Instanz mit Buchungen Okt.–Dez. | 1. `node persistenz-snapshot.mjs speichern`. 2. Prozess beenden (auch hart). 3. Neu starten. 4. `node persistenz-snapshot.mjs vergleichen` | Hash des Datenstands vor und nach Neustart identisch |
| BT-ZE-01…04 | Mitarbeit, T1 bestehende Sitzung | Browser-Skript | wie ZE-01, ZE-03, ZE-06 (ohne Stoppen), ZE-05 | wie oben |

### Manuelle Testfälle Zeiterfassung und Bedienung

**MT-01 · Homeoffice: Zeit über die Oberfläche erfassen, ändern, löschen** (R1, Priorität 2)
- Rolle/Umgebung: Mitarbeit, T1 über Internet (HTTPS) im Desktop-Browser.
- Ausgangsdaten: Dezember offen, am gewählten Tag (z. B. 14.12.) keine Buchung; Saldo notieren.
- Schritte und Soll:
  1. «Übersicht» → «Zeit erfassen»: Arbeitstag 14.12., Projekt Kundenportal, Beginn 08:00, Ende 12:30, Pause 30, Bemerkung «MT-01», «Speichern». → Meldung «Änderung gespeichert.», Arbeitszeit +4:00, Saldo +4:00, «Stunden pro Projekt» Kundenportal 4:00 h.
  2. «Arbeitszeiten»: Buchung im Journal mit Netto 4:00; Status «Offen».
  3. «Ändern» → Ende 12:00 → «Speichern». → Netto 3:30.
  4. «Löschen» → Bestätigungsdialog «Buchung löschen» → «Löschen». → Buchung weg, Saldo wie vor Schritt 1.
  5. «Monatsauswertung» → «Letzte Änderungen» enthält erfasst/korrigiert/gelöscht mit Zeitpunkt und Person.

**MT-02 · Fehleingaben in der Oberfläche** (R4, Priorität 3)
- Rolle/Umgebung: Mitarbeit, T1. Ausgangsdaten: gespeicherte Buchung 14.12. 08:00–12:30 (aus MT-01, Schritt 1).
- Schritte und Soll:
  1. «Zeit erfassen» 14.12. 10:00–11:00, Pause 0, «Speichern». → Dialog bleibt offen, rote Meldung «Dieser Zeitraum überschneidet sich mit einer Buchung.», Eingaben bleiben erhalten.
  2. Im selben Dialog 13:00–14:00, Pause 90, «Speichern». → Meldung «Die Pause muss kürzer als die erfasste Zeit sein.»
  3. «Abbrechen», Journal prüfen. → Nur die ursprüngliche Buchung 08:00–12:30, unverändert.

**MT-03 · Statusanzeigen und Monatsauswertung** (R6/R2, Priorität 5)
- Rolle/Umgebung: Mitarbeit, T1. Schritte und Soll: Kopfzeile zeigt «Name · Monat Jahr»; Journal zeigt «Offen» bzw. «Abgeschlossen»; Stempeluhr zeigt «Gestoppt»/«Läuft»; «Monatsauswertung» zeigt Vortrag, Arbeitszeit, bezahlte Abwesenheiten, Soll bis Stichtag, neuen Saldo, Soll ganzer Monat, Tageswerte (zukünftige Tage «offen»), «CSV exportieren» und «Drucken».

**MT-04 · Unterwegs: Smartphone-Ansicht und Stempeluhr** (R1/R6, Priorität 2)
- Rolle/Umgebung: Mitarbeit 60 % (`luca`), Browser mit Geräteemulation 375 × 812 px (T2; gleiche Oberflächenversion wie T1).
- Schritte und Soll:
  1. Anmelden. → Navigation als waagrechte Leiste, Kennzahlen lesbar, kein Inhalt abgeschnitten ausser scrollbaren Tabellen.
  2. «Jetzt einstempeln» → Projekt wählen → «Starten». → Status «Läuft», Startzeit und Projekt angezeigt.
  3. Mindestens 1 Minute warten → «Zeit buchen» → Pause 0 → «Zeit buchen». → Status «Gestoppt», Buchung in «Letzte Buchungen», Projektstunden erhöht.

**MT-05 · Büro: lokaler Betrieb und Neustart** = ZE-07.

## 2 Abrechnung (R2)

| ID | Rolle / Umgebung | Ausgangsdaten | Prüfschritte | Soll |
|---|---|---|---|---|
| AB-01 | Mitarbeit 60 % (`luca`), HR; T1/T2 | Bestandsdaten Dezember, Wochenplan 480,480,0,480,0,0,0 | Zeitkonto lesen; Soll/Gutschrift aus Wochenplan und bewilligten Abwesenheiten unabhängig nachrechnen; Vormonat lesen; HR-Stundenliste lesen | Soll, Gutschrift, Monatsvorschau = Nachrechnung; Arbeit = Summe Nettominuten; Differenz = Arbeit + Gutschrift − Soll; Endsaldo = Vortrag + Differenz; Vortrag = Endsaldo Vormonat; HR-Liste = persönlicher Saldo |
| AB-02 | Mitarbeit 60 %, Entwicklungsleitung, HR | 2 freie Plantage d1, d2; Projekte A, B | 1. Buchung d1 08:00–12:30/30 auf A. 2. Korrektur auf 08:00–11:00/0. 3. Projektwechsel A → B | 1. Monatstotal, Projekt A, Beitrag Person, Gesamtsumme je +240; 2. je +180, Saldo +180; 3. A zurück auf 0, B +180, Gesamtsumme +180 unverändert; HR-Liste Arbeit = Monatstotal |
| AB-03 | Mitarbeit 60 % | planfreier Tag d3 (z. B. Mittwoch) | Buchung d3 08:00–10:00 | Tages-Soll 0; Tagesdifferenz +120; Saldo +120; Soll unverändert |
| AB-04 | Mitarbeit 60 %, HR | d2, Tagesplan 480 | Ferien beantragen → Saldo prüfen → HR bewilligt → prüfen → HR widerruft | beantragt: Saldo unverändert; bewilligt: Art Ferien, Soll 480, Gutschrift 480, Tagesdifferenz 0, Saldo +480 gegenüber vorher (vorher −480 am Tag); widerrufen: Saldo wie vorher |
| AB-05 | wie AB-04 | wie AB-04 | Krankheit | Soll 480, Gutschrift 480, Differenz 0 |
| AB-06 | wie AB-04 | wie AB-04 | Gleitzeitabbau | Soll 480, Gutschrift 0, Differenz −480, Saldo unverändert |
| AB-07 | wie AB-04 | wie AB-04 | Unbezahlter Urlaub | Soll 0, Gutschrift 0, Differenz 0, Saldo +480; HR-Liste unbezahlt 480 min |
| AB-08 | Mitarbeit 60 %, HR | Buchung an d1 | Ferien für d1 beantragen, HR bewilligt | 400 «Im Zeitraum bestehen Arbeitsbuchungen …»; Antrag zurückziehen |
| AB-09 | – | – | Testbuchungen löschen | Saldo und Gesamtsumme Projekte wie vor AB-01 |
| AS-01–06 | Admin, HR, Entwicklungsleitung, Projektleitung, neue Testperson; **nur T2** | siehe Szenario unten | siehe Szenario | siehe Tabelle unten |
| BT-AB-01 | Mitarbeit T1 | freier Plantag | Ferien beantragen, überschneidenden Antrag stellen, selbst bewilligen, zurückziehen | Saldo unverändert; 400; 403; 204 «Zurückgezogen» |

### Szenario AS (Monat November 2026, nachgerechnete Sollwerte)

Ausgangsdaten: Administration legt Testperson an (Rolle Mitarbeit, Eintritt 01.11.2026, Anfangssaldo 0, Wochenplan Mo/Di/Do je 480 min = 1440 min = 60 %). November 2026 hat 13 Plantage (Mo 2/9/16/23/30, Di 3/10/17/24, Do 5/12/19/26).

| Schritt | Eingabe | Nachrechnung |
|---|---|---|
| Buchung Mo 02.11. | 08:00–17:00, Pause 60, Kundenportal | 540 − 60 = **480** |
| Buchung Di 03.11. | 08:00–18:00, Pause 30, Kundenportal | 600 − 30 = **570** |
| Buchung Mi 04.11. (planfrei) | 08:00–10:00, Betrieb & Support | **120** |
| Ferien Do 05.11.–Mo 09.11. | bewilligt durch HR | Plan Do 480 + Fr/Sa/So 0 + Mo 480 = Gutschrift **960** |
| Gleitzeitabbau Di 10.11. | bewilligt | Soll 480, Gutschrift 0 → Tagesdifferenz **−480** |
| Unbezahlter Urlaub Do 12.11. | bewilligt | Soll **0** (statt 480), unbezahlt 480 |
| Krankheit Mo 16.11. | bewilligt | Gutschrift **480** |
| **Summe** | | Arbeit 480+570+120 = **1170**; Gutschrift 960+480 = **1440**; Soll 13 × 480 − 480 = **5760**; Differenz 1170 + 1440 − 5760 = **−3150 (−52:30)**; Endsaldo −3150; Vortrag Dezember −3150 |
| Korrektur (AS-03) | Di 03.11. auf 08:00–16:30, Pause 30 | 480 statt 570 → Arbeit **1080**; Projekt Kundenportal: Beitrag Person 480 + 480 = **960**; Projektsumme und Gesamtsumme **−90** (Projektleitung und Entwicklungsleitung) |
| Abschluss (AS-04) | HR schliesst November | Abschluss Dezember → 400 «vergangene»; Ändern, Löschen, Neubuchung im November → 400 «abgeschlossenen Monat»; Datenstand unverändert |
| Lohnblatt (AS-05) | Stundenlohn 30.00, Zulagen 20.00, Abzüge 10+10+5+5+5 = 35.00, definitiv | Minuten 1080 + 1440 = **2520** = 42 h; Grundlohn 42 × 30 = **1260.00**; Brutto **1280.00**; Netto **1245.00**. Fehlerfälle: Zulage 20.555 → 400 «zwei Dezimalstellen»; weitere Abzüge 5000 → 400 «übersteigen»; Überschreiben definitiv → 400 «wieder öffnen»; Monat öffnen → 400 «Lohnblatt» |
| Wiederöffnung (AS-06) | Lohnblatt öffnen, Monat öffnen, Korrektur Di 03.11. auf 08:00–17:00/30 | alle 204; Arbeit 1080 + 30 = **1110**; Entwurf Monatslohn 5000.00 mit Korrektur −250.50 → Brutto **4749.50**, Minuten 1110 + 1440 = **2550**; Änderungsprotokoll enthält Abschluss, Lohnblatt, Wiederöffnung |

### Unit-Tests Berechnung (R2/R1/R4)

| ID | Inhalt | Soll |
|---|---|---|
| UT-AZ-01 | Abnahmebeispiel F06 | 08:00–12:30/30 → 240 |
| UT-AZ-02 | Gültige Grenzwerte | 00:00–00:01 → 1; 00:00–24:00 → 1440; 23:59–24:00 → 1; Pause 59 bei 60 min → 1 |
| UT-AZ-03 | Ungültige Zeitspannen | Ende ≤ Beginn, Pause ≥ Anwesenheit, Pause < 0, Beginn < 0, Ende > 1440 → Fachfehler mit Meldung |
| UT-AZ-04 | Zeitformat | «24:00» nur als Ende; «8:00», «25:00», «12:60», leer, null → «HH:mm» |
| UT-AZ-05 | Datum | 2000-01-01, 2099-12-31, 2028-02-29 gültig; 1999-12-31, 2100-01-01, 2026-02-29, «19.12.2026» ungültig |
| UT-AZ-06/07 | Abnahmebeispiele F11 | Ferien: Gutschrift 480, Differenz 0; Gleitzeitabbau: Differenz −480 |
| UT-AZ-08 | Abwesenheitsarten | ohne: −480; Krankheit 0; unbezahlt/Sabbatical Soll 0 |
| UT-AZ-09–11 | Teilzeit | planfreier Tag +120; Woche 60 % mit 30 h Arbeit → +360; Ferien an planfreiem Tag → 0 |
| UT-AZ-12 | Wochentag | Montag 0 … Sonntag 6 |
| UT-LO-01 | Abnahmebeispiel F21 | 450 + 30 min à 30.00 → 240.00; +20 −35 → 225.00 |
| UT-LO-02 | Rundung | 0.30 × 5 min → 0.03; 33.33 × 1 → 0.56; 25.10 × 7 → 2.93; 25.10 × 2 → 0.84; 28.00 × 10080 → 4704.00 |
| UT-LO-03 | Monatslohn | 5200 − 260 + 100 = 5040 brutto, −550 → 4490 |
| UT-LO-04–07 | Grenzwerte Geld | 1 000 000.00 ok; 1 000 000.01, 10.555, −0.01 → Fehler; negative Korrektur bis Brutto 0 ok; Abzüge > Brutto → «übersteigen»; unbekanntes Modell → Fehler |

## 3 Rollenrechte und Schutz (R3)

| ID | Rollen | Prüfschritte | Soll |
|---|---|---|---|
| RR-01 | alle 7 Konten | Anmelden, Rolle lesen | Konto ↔ Rolle gemäss Konzept Kapitel 5 |
| RR-02 | alle | GET eigenes Zeitkonto | 200, angezeigte Person = angemeldete Person; Mitarbeit sieht nur sich in der Personenauswahl |
| RR-03 | MA, PL, EL / HR, Admin | GET Zeitkonto von `luca` | 403 / 200 mit richtiger Person |
| RR-04 | MA, HR / PL ×2 / EL, Admin | GET Projektbericht | 403 / nur zugewiesene Projekte, Summe = Summe sichtbarer Projekte, Beteiligte nur {id, name, minuten} / alle Projekte (auch ohne Buchungen) |
| RR-05 | MA, PL, EL / HR, Admin | GET HR-Liste, GET/PUT fremdes Lohnblatt | 403 / 200, Liste enthält `luca` |
| RR-06 | MA, PL, EL, HR, Admin | `luca` bucht; alle anderen versuchen PUT und DELETE dieser Buchung | jeweils abgewiesen (403 oder 400), Buchung danach unverändert |
| RR-07 | MA, PL, EL, HR / Admin | Konto anlegen, Projekt anlegen, Leitung setzen, Wochenplan setzen (jeweils mit absichtlich ungültigen Daten) | 403 / 400 (berechtigt, Validierung greift); keine Daten verändert |
| RR-08 | MA, PL, EL / HR, Admin / Antragstellerin | `luca` beantragt Ferien 28.–29.12.2099; andere bewilligen bzw. ziehen zurück; HR/Admin setzen unzulässigen Status «Widerrufen» | 403 / 400 «Statuswechsel» / Rückzug 204 |
| RR-09 | HR / Admin | HR: eigener Antrag bewilligen, eigener Monat abschliessen, eigenes Lohnblatt speichern und wieder öffnen; T2 zusätzlich gültiger Entwurf | alles 403 (Annahme A2); Admin für HR-Antrag berechtigt |
| RR-10 | ohne Anmeldung | GET Zeitkonto, HR-Liste, Projektbericht; POST Buchung | 401 |
| RR-11 | Admin, PL ×2; nur T2 | Projekt der zweiten Projektleitung zuweisen, Berichte lesen, zurücksetzen | sofort wirksam auch für Vormonat; bisherige PL sieht Projekt nicht mehr |
| SI-01 | Mitarbeit | Anmelden, Cookie prüfen, Abmelden | HttpOnly, SameSite=Strict, Max-Age 43200 (12 h), bei HTTPS Secure; nach Abmelden 401 |
| SI-02 | Mitarbeit | POST ohne `X-Tempus`; POST mit fremder `Origin` | 403; keine Buchung entstanden |
| SI-03 | Mitarbeit | Kopfzeilen API | `Cache-Control: no-store`, `nosniff`, CSP `frame-ancestors 'none'` |
| SI-04 | ohne | 10 Fehlanmeldungen auf unbekannten Login, 11. Versuch | 10 × 401, danach 429 «Zu viele Anmeldeversuche» |
| SI-05 | ohne | falsches Passwort für bestehenden und unbekannten Login | 401, identische Meldung «Login oder Passwort stimmt nicht.» |
| SI-06 | Testperson, T2 | Passwortwechsel mit falschem alten / zu kurzem / gültigem Passwort | 400 / 400 «10 bis 128» / 204; beide alten Sitzungen 401; altes Passwort abgewiesen, neues angenommen |
| BT-RR-01 | Mitarbeit, T1 | fremdes Journal, HR-Liste, Projektbericht, fremdes Lohnblatt, Abschluss, Projekt/Konto anlegen, Schreiben ohne Kopfzeile | alle 403; Personenauswahl nur eigene Person |

## 4 Fehleingaben (R4)

Gemeinsamer Ablauf: Rolle Mitarbeit; Basisbuchung freier Tag 08:00–10:00 gespeichert; Datenstand vorher erfassen → ungültige Eingabe senden → Status und Meldung prüfen → Datenstand nachher vergleichen.

| ID | Ungültige Eingabe | Soll-Meldung (Stichwort) |
|---|---|---|
| FE-01 | Ende 13:00 vor Beginn 14:00 | «Ende … nach dem Beginn» |
| FE-02 | 13:00–14:00, Pause 60 (Grenzwert) | «Pause … kürzer» |
| FE-03 | Pause −5 | «Pause» |
| FE-04 | 09:59–11:00 gegen gespeicherte 08:00–10:00 | «überschneidet» |
| FE-05 | Datum morgen | «ausserhalb» |
| FE-06 | Tag vor Eintritt | «ausserhalb» |
| FE-07 | 30.02.2026 | «gültiges Datum» |
| FE-08 | 31.12.1999 | «2000 … 2099» |
| FE-09 | Ende 25:00 | «HH:mm» |
| FE-10 | Notiz 301 Zeichen | «300» |
| FE-11 | Projekt-ID 999999 | «Projekt» |
| FE-12 | Pause «zehn» (Text statt Zahl, nur API) | «Pause» (Meldung soll das Feld nennen) |
| FE-13 | Korrektur der gespeicherten Buchung mit Pause 500 | «Pause»; gespeicherte Buchung unverändert |
| FE-14 | Abwesenheit 20.12. bis 10.12. | «Zeitraum … ungültig» |
| FE-15 | Abwesenheitsart «Urlaub» | «Abwesenheitsart» |
| FE-16 | leeres Datum | «Datum» |
| Soll für alle | | HTTP 400 und Datenstand vor/nach identisch |
| BT-FE-01–06 | T1: zu lange Pause bei Korrektur, Überschneidung, Ende vor Beginn, Zukunft, «7.30», 301 Zeichen | wie oben |
| MT-02 | Oberfläche T1 | siehe manuelle Testfälle |

## 5 Gleichzeitige Nutzung (R5)

| ID | Ablauf | Soll |
|---|---|---|
| LP-01 | 50 Konten (T1: 43, Begründung im Testkonzept Kap. 7) melden sich **gleichzeitig** an. Danach 5 Runden; pro Runde führen alle gleichzeitig aus: Zeitkonto lesen → eigene Buchung im Fenster 00:00–01:15 eines vergangenen Tages speichern → Zeitkonto lesen und Buchung kontrollieren; parallel je ein Aufruf HR-Stundenliste und Projektbericht | Anmeldung p95 ≤ 3000 ms; Lesen p95 ≤ 1000 ms; Schreiben p95 ≤ 1500 ms; Auswertungen p95 ≤ 3000 ms; keine Anfrage > 5000 ms; 0 Fehler/Abbrüche; alle bestätigten Buchungen gespeichert (50 × 5 = 250) |
| LP-02 | Dieselbe Person sendet 10 überlappende Buchungen 20:00–21:00 gleichzeitig | genau 1 × 204, 9 × 400 «überschneidet», genau 1 gespeicherte Buchung |
| LP-03 | Alle Lastbuchungen parallel löschen | 0 Restbuchungen |
| BT-LP-01 | wie LP-02 im Testsystem (18:00–19:00) | wie LP-02 |
| BT-LP-02 | 30 gleichzeitige Abrufe Zeitkonto im Testsystem | alle 200; p95 ≤ 1000 ms |
