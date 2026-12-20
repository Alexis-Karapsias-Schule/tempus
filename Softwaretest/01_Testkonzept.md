# Testkonzept Tempus 1.1.0

| Angabe | Inhalt |
|---|---|
| Testobjekt | Tempus 1.1.0, Zeiterfassung für rund 50 Mitarbeitende (Quellstand `009b57c`, Pflichtenheft Version 1.1.0) |
| Auftrag | Unabhängiger, systematischer Test vor der Einführung (Modul Softwaretest, Gruppe g08) |
| Testumgebungen | **T1** Testsystem `https://g08.ina3b.gbssg.ch` (Kopie Produktivsystem, Daten bis November, 50 Konten) · **T2** lokale Instanz `http://127.0.0.1:5184` aus dem Quellstand mit Kopie von `Demodaten/tempus.sqlite3` |
| Stand | 19.12.2026 |
| Verwandte Dokumente | `02_Testfaelle.md`, `03_Testprotokoll.md`, `04_Fehlerberichte.md`, `05_Testbericht_und_Empfehlung.md`, `README.md` (Ausführungshinweise) |

## 1 Ausgangslage und Testgrundlage

Testgrundlage sind das Pflichtenheft Tempus 1.1.0 (Anforderungen F01–F23, Q01–Q08), die Aufgabenstellung mit den Erwartungen aus dem Auftraggebergespräch, die Bedienungsanleitung `Verteilung/LIESMICH.md` und der Quellcode. Der Test ist ein Black-Box-Test über Oberfläche und HTTP-Schnittstelle, ergänzt durch Unit-Tests der Berechnungsregeln (Tempus.Core) und eine Code-Durchsicht zur Ursachenanalyse von Befunden.

**Version nachvollziehbar:** Die vom Testsystem ausgelieferten Dateien `tempus.js`, `tempus.css` und `index.html` haben dieselben SHA-256-Werte wie der Quellstand `009b57c` im Repository. Jeder automatisierte Lauf protokolliert diese Werte, den Serverkopf, Datum und Node-Version (`ergebnis.md` → Tabelle «Angabe/Wert»).

## 2 Risikoanalyse und Prioritäten

Bewertung: Eintrittswahrscheinlichkeit (E) und Schadensausmass (S) je 1 (gering) bis 3 (hoch). Risikozahl = E × S. Die Auswirkung ergibt sich aus den Folgen für Betroffene und Abrechnung.

| Nr. | Risikobereich (Auftraggeberaussage) | Mögliche Folgen für Betroffene / Abrechnung | E | S | Zahl | Priorität | Testtiefe |
|---|---|---|---|---|---|---|---|
| **R2** | Abrechnung: Monatsabrechnung, Projektsummen, Teilzeit, Abwesenheiten, nachträgliche Korrekturen, Lohnblatt | Falscher Lohn und falscher Gleitzeitsaldo für alle 50 Personen, falsche Projektverrechnung an Kunden, Nachzahlungen und Vertrauensverlust; Fehler bleiben oft unbemerkt und summieren sich über Monate (Vortrag) | 2 | 3 | **6** | 1 | Sehr hoch: jede Abwesenheitsart, Teilzeit, Korrektur, Abschluss, Lohnblatt mit nachgerechneten Sollwerten; Unit- und API-Tests |
| **R3** | Rollenrechte: niemand darf Arbeitszeiten oder Personaldaten ohne Berechtigung sehen oder ändern | Verletzung des Datenschutzes (Absenzgründe, Löhne), Manipulation fremder Zeiten oder des eigenen Lohns, rechtliche Folgen; betrifft alle Personen | 2 | 3 | **6** | 1 | Sehr hoch: vollständige Rollen-Matrix (5 Rollen × alle geschützten Funktionen), erlaubte und unerlaubte Zugriffe, Lesen und Ändern getrennt |
| **R1** | Zeiterfassung im Büro, Homeoffice und unterwegs: einfach und zuverlässig | Ohne Erfassung keine Abrechnung; verlorene oder falsche Buchungen führen direkt zu falschem Saldo/Lohn; tägliche Nutzung durch alle | 2 | 3 | **6** | 2 | Hoch: Erfassen, Ändern, Löschen, Stempeluhr, Grenzwerte, Persistenz; in allen drei Nutzungssituationen |
| **R4** | Fehleingaben verständlich melden, gespeicherte Daten dürfen nicht verloren gehen | Datenverlust oder unbemerkte Fehlbuchungen; Mehraufwand im Support, Frust bei Personen | 2 | 2 | **4** | 3 | Hoch: jede Validierungsregel aus F02/F03/F09/F20 mit Vorher-/Nachher-Vergleich des Datenstands |
| **R5** | Gleichzeitige Nutzung: ausreichend schnell und stabil | Wartezeiten zu Arbeitsbeginn/-ende (Stosszeiten), Abbrüche, im schlimmsten Fall doppelte oder verlorene Buchungen | 1 | 3 | **3** | 4 | Mittel: Lasttest mit 50 parallelen Personen, Wettlauf identischer Buchungen, Stabilitätsprüfung |
| **R6** | Bedienbarkeit am Gerät (Q03): Navigation, Formulare, Statusanzeigen | Fehlbedienung unterwegs, falsche Interpretation von Status (offen/abgeschlossen) | 2 | 1 | **2** | 5 | Niedrig: manuelle Prüfung Desktop- und Smartphone-Ansicht |

**Begründung der Reihenfolge:** Zuerst werden die Abläufe getestet, deren Ausfall Betrieb oder Abrechnung am stärksten trifft (Auftraggeberwunsch): Abrechnung (R2) und Rechte (R3) haben das grösste Schadensausmass (Geld, Datenschutz) und werden am tiefsten getestet. Die Zeiterfassung (R1) ist Voraussetzung für R2 und wird deshalb vor den Abrechnungstests mit den Grundfällen abgesichert (Smoke-Test ZE-01). Fehleingaben (R4) betreffen dieselben Daten, haben aber meist sichtbare und behebbare Folgen. Last (R5) ist bei 50 Personen und SQLite mit serialisierten Schreibzugriffen weniger wahrscheinlich, hätte aber bei Datenverlust hohe Folgen; darum wird neben Antwortzeiten gezielt Datenverlust geprüft. Bedienbarkeit (R6) wird stichprobenartig geprüft.

**Rangfolge bei gleicher Risikozahl (R1, R2, R3 je 6):** Bei gleicher Risikozahl entscheidet, ob ein Fehler unbemerkt bleibt und wie viele Personen er betrifft. Fehler in der Abrechnung (R2) und in den Rechten (R3) bleiben oft unbemerkt, wirken direkt auf Lohn bzw. Datenschutz und summieren sich (Vortrag, wiederholter Zugriff). Fehler beim Erfassen (R1) fallen den Personen in der Regel sofort auf, weil sie ihre Buchung sehen, und lassen sich korrigieren. Darum erhält R1 Priorität 2, wird aber wegen seiner Rolle als Voraussetzung für R2 mit dem Smoke-Test ZE-01 zuerst ausgeführt.

**Ausführungsreihenfolge:** Smoke-Test R1 → R2 → R3 → R4 → R1 vertieft → R5 → R6. In der automatisierten Suite ist die Reihenfolge technisch ZE → FE → RR → SI → AB → AS → LP, damit jede Suite ihre Testdaten selbst anlegt und wieder entfernt; die Priorität zeigt sich in Testtiefe und Anzahl Prüfschritte.

## 3 Testziele und prüfbares Soll

| Risiko | Testziel | Prüfbares Soll (Abnahmekriterium) | Testfälle |
|---|---|---|---|
| R1 | Z1: Eigene Arbeitszeit lässt sich erfassen, ändern und löschen | Buchung 08:00–12:30, 30 min Pause ergibt in Journal, Projektsumme und Saldo je **240 min** (F06); Änderung ersetzt Werte unter derselben ID; Löschen stellt den vorherigen Saldo exakt wieder her | ZE-01–ZE-05, MT-01, BT-ZE-01/02/04, UT-AZ-01 |
| R1 | Z2: Erfassung funktioniert im Büro, im Homeoffice und unterwegs | Büro: lokale Instanz am Arbeitsplatz; Homeoffice: Testsystem über Internet/HTTPS; unterwegs: Smartphone-Ansicht 375 px und Stempeluhr. In allen drei Situationen gelingt Erfassen/Stempeln mit korrektem Ergebnis | MT-01, MT-04, MT-05, ZE-06, BT-* |
| R1 | Z3: Korrekte Buchungen bleiben gespeichert | Datenstand (Buchungen, Abwesenheiten, Summen) ist identisch nach neuer Sitzung, nach einer abgewiesenen Fehleingabe und nach einem Neustart des Servers | ZE-04, MT-05 (ZE-07), FE-* |
| R1 | Z4: Stempeluhr korrekt | Höchstens eine Uhr; Stoppen vor 1 Minute wird abgewiesen; Stoppen erzeugt Buchung ab gespeicherter Startzeit; Verwerfen erzeugt keine Buchung | ZE-06, BT-ZE-03, MT-04 |
| R2 | Z5: Gleitzeitsaldo bei Teilzeit stimmt | Soll = Summe der Tageswerte des Wochenplans bis Stichtag; Arbeit an planfreiem Tag erhöht Saldo um die Arbeitsminuten; Endsaldo = Vortrag + Arbeit + Gutschrift − Soll; Vortrag = Endsaldo Vormonat | AB-01, AB-03, AS-02, UT-AZ-09/10 |
| R2 | Z6: Abwesenheiten werden korrekt verrechnet | Ferien/Krankheit: Gutschrift = Tagesplan, Differenz 0; Gleitzeitabbau: Gutschrift 0, Differenz −Tagesplan; unbezahlter Urlaub: Soll 0, in HR-Liste als unbezahlt; nur bewilligte Abwesenheiten wirken | AB-04–AB-08, AS-02, UT-AZ-06–08 |
| R2 | Z7: Projektsumme und Monatstotal nach Korrektur | Nach Korrektur einer Buchung ändern sich Monatstotal, Projektsumme, Personenbeitrag und Gesamtsumme genau um die Differenz (z. B. −90 min); Projektwechsel verschiebt die Minuten ohne Änderung der Gesamtsumme | AB-02, AS-03, BT-ZE-02 |
| R2 | Z8: Monatsabschluss und Lohnblatt | Abschluss nur für vergangene Monate; danach keine Änderung möglich; Lohnblatt = Ansatz × (Arbeit + bezahlte Gutschrift) ÷ 60, auf Rappen gerundet; Abnahmebeispiel 240.00 / 225.00 | AS-04–AS-06, UT-LO-01–07 |
| R3 | Z9: Rollen erhalten genau die vorgesehenen Rechte | Rollen-Soll-Matrix (Kapitel 5) wird für jede Zelle eingehalten: erlaubte Zugriffe 200/204 (bzw. 400 bei absichtlich ungültigen Nutzdaten), unerlaubte 403/401, unerlaubtes Ändern verändert keine Daten | RR-01–RR-11, BT-RR-01, SI-* |
| R4 | Z10: Fehleingaben werden verständlich gemeldet, Daten bleiben erhalten | HTTP 400; Meldung nennt den Anlass (z. B. «überschneidet», «Pause», «HH:mm»); Datenstand vor und nach der Fehleingabe ist byte-gleich | FE-01–FE-16, BT-FE-01–06, MT-02 |
| R5 | Z11: Antwortzeiten bei gleichzeitiger Nutzung | 50 gleichzeitige Personen: Anmeldung p95 ≤ 3 s; Lesen p95 ≤ 1 s; Schreiben p95 ≤ 1,5 s; Auswertungen p95 ≤ 3 s; keine Anfrage > 5 s | LP-01, BT-LP-02 |
| R5 | Z12: Stabilität ohne Datenverlust | 0 Fehlerantworten/Abbrüche; jede bestätigte Buchung ist gespeichert; bei 10 zeitgleichen überlappenden Buchungen derselben Person bleibt genau eine (Q06) | LP-01–LP-03, BT-LP-01 |
| R6 | Z13: Bedienung am Gerät | Ansicht zeigt Person und Monat; Status offen/abgeschlossen und läuft/gestoppt sichtbar; Formulare und Navigation bei 375 px bedienbar | MT-03, MT-04 |

## 4 Offene Fragen, Klärungen und Annahmen

| Nr. | Frage / Unklarheit | Getroffene Annahme (bis zur Klärung mit der Auftraggeberschaft) |
|---|---|---|
| A1 | Pflichtenheft nennt **keine Grenzwerte für Antwortzeit und Last** («Offene Abnahmegrösse»). | Soll gemäss Ziel Z11: 50 gleichzeitige Personen (alle Mitarbeitenden zur Stosszeit), gemessene Aktionen Anmelden, Zeitkonto lesen, Buchung speichern, Auswertung (HR-Liste/Projektbericht). Grenzwerte p95 Lesen ≤ 1 s, Schreiben ≤ 1,5 s, Anmelden ≤ 3 s (bewusst langsame Passwortprüfung PBKDF2), Auswertung ≤ 3 s, Maximum 5 s, 0 % Fehler. Begründung: 1 s gilt als Grenze für ungestörtes Arbeiten, Anmeldung und Monatsberichte sind selten. **Bitte bestätigen.** |
| A2 | Darf HR das **eigene Lohnblatt** bearbeiten? Pflichtenheft: «Administration … einschliesslich der Bearbeitung eigener HR-Vorgänge», «Für eigene HR-Anträge entscheidet die Administration». | Eigene HR-Vorgänge (Anträge, Monatsabschluss **und Lohnblatt**) der HR-Person erledigt nur die Administration (Vier-Augen-Prinzip). Abweichung → Befund B-01. **Bitte bestätigen.** |
| A3 | Was bedeutet «unterwegs» technisch? | Smartphone-Browser über eine erreichbare Netzadresse (VPN/Internet) auf dieselbe Instanz (Q05). Geprüft mit Smartphone-Ansicht 375 × 812 px und mit dem Testsystem über Internet. Echte Mobilfunknetze und VPN wurden nicht getestet. |
| A4 | Feiertage? | Gemäss F08 gilt der Wochenplan auch an Feiertagen (kein Feiertagskalender). Kein Befund, aber fachlich zu bestätigen (z. B. 25.12. hat 8 h Soll). |
| A5 | Testsystem enthält Daten bis November; Dezember ist leer und offen. | Testbuchungen erfolgen im Dezember (vergangene Tage) und werden nach jedem Test gelöscht. Abwesenheiten bleiben als «Zurückgezogen»/«Widerrufen» im Verlauf. Konten werden im Testsystem **nicht** angelegt; Szenarien mit eigener Testperson (AS) laufen in T2. |
| A6 | Zeitzone des Servers | Server rechnet mit lokaler Zeit (Änderungsprotokoll zeigt +01:00). Prüfung «Ende nicht in der Zukunft» damit konsistent zur Schweizer Zeit. |
| A7 | Die Rollen im Testsystem weichen von der Demo ab (zusätzlich HR `martina.mueller`, Projektleitung `rafael.costa`). | Rollen-Tests verwenden je Rolle ein Konto gemäss `konfiguration.testsystem.json`; Logins (nicht Passwörter) sind dort hinterlegt. |
| A8 | Zugangsdaten des Testsystems | Werden nur zur Laufzeit über Umgebungsvariablen eingegeben (`Testlauf-Testsystem.ps1`), nie in Dateien oder Protokollen gespeichert. |
| A9 | Sitzungsablauf 12 h, Stempeluhr über Mitternacht (F05), HTTPS-Freigabe (Q05), Datenmigration (Q08) | Nicht in der Testzeit ausführbar bzw. nicht im Testauftrag gewichtet → durch Code-Durchsicht plausibilisiert und im Bericht als nicht getestet ausgewiesen. |

## 5 Rollen, Testkonten und Soll-Rechte

| Rolle (Geschäft) | Konto T2 (lokal) | Konto T1 (Testsystem) | Eigenes Zeitkonto | Fremdes Journal / Absenzen | Projektbericht | HR-Liste, Lohnblatt fremd | Anträge entscheiden | Monat abschliessen | Konten, Pensen, Projekte, Leitung |
|---|---|---|---|---|---|---|---|---|---|
| Mitarbeit | `nora`, `luca` (60 %) | `nora.keller`, `luca.meier` (60 %) | lesen/ändern | nein | nein | nein | nur eigenen Antrag zurückziehen | nein | nein |
| Projektleitung | `samira`, `mara` | `samira.frei`, `mara.vogel` | lesen/ändern | nein | nur zugewiesene Projekte | nein | nein | nein | nein |
| Entwicklungsleitung | `jonas` | `jonas.baumann` | lesen/ändern | nein | alle Projekte + Gesamtsumme | nein | nein | nein | nein |
| Personalbüro (HR) | `hr` | `elena.rossi` | lesen/ändern | ja | nein | ja (nicht eigenes) | ja, ausser eigene | ja, ausser eigenen | nein |
| Administration | `admin` | `andrea.schmid` | lesen/ändern | ja | alle Projekte | ja | ja, auch eigene | ja | ja |

## 6 Testmethoden und Werkzeuge

| Methode | Einsatz (Ziele) | Werkzeug | Begründung manuell / automatisiert |
|---|---|---|---|
| Unit-Test mit Äquivalenzklassen und Grenzwertanalyse | Berechnungsregeln Arbeitszeit, Tagesbilanz, Abwesenheitsarten, Lohn/Rundung (Z1, Z5, Z6, Z8, Z10) | xUnit (.NET 10), `Automatisiert/Tempus.Core.Tests` | Automatisiert: viele Wertekombinationen, schnell und exakt wiederholbar, unabhängig von Daten und Datum |
| Automatisierter Black-Box-Test der HTTP-Schnittstelle (anforderungsbasiert, Zustandsübergänge) | Erfassen/Ändern, Abrechnung mit Nachrechnung, Rollen-Matrix, Fehleingaben mit Vorher/Nachher-Vergleich, Sicherheit (Z1–Z12) | Node.js ≥ 20 ohne Zusatzpakete, `Automatisiert/api-tests/tempus-tests.mjs` | Automatisiert: Rechteprüfungen (> 100 Kombinationen) und Datenvergleiche sind manuell fehleranfällig; Läufe nach jeder Korrektur in Sekunden wiederholbar (Regressionstest) |
| Szenariotest mit eigens angelegter Testperson | Monatsabrechnung Teilzeit mit allen Abwesenheitsarten, Abschluss, Lohnblatt (Z5–Z8) | API-Suite AS (nur T2) | Exakt bekannter Ausgangszustand ermöglicht absolute, von Hand nachgerechnete Sollwerte |
| Differenztest auf Bestandsdaten | Abrechnung im Testsystem ohne neue Konten (Z5–Z7) | API-Suite AB | Funktioniert auf beliebigen Echtdaten, weil die erwartete Veränderung (Delta) bekannt ist |
| Last- und Parallelitätstest | 50 gleichzeitige Personen, Wettlauf identischer Buchungen (Z11, Z12) | API-Suite LP (parallele Promises), Browser-Skript | Automatisiert: Gleichzeitigkeit ist manuell nicht herstellbar; Messwerte objektiv |
| Manueller, skriptbasierter UI-Test | Bedienung in Desktop- und Smartphone-Ansicht, Meldungen, Statusanzeigen (Z2, Z10, Z13) | Chrome, eingebetteter Chromium-Browser mit Geräteemulation | Manuell: Verständlichkeit von Meldungen und Bedienbarkeit braucht menschliche Beurteilung; wenige Fälle |
| Browser-Testskript in bestehender Sitzung | Kernfälle im Testsystem ohne Weitergabe von Passwörtern (Z1, Z3, Z9, Z10, Z12) | `Automatisiert/browser/testsystem-mitarbeit.js` (Konsole) | Halbautomatisch: nutzt die angemeldete Sitzung, liefert Messwerte und Ist-Ergebnisse direkt aus dem Testsystem |
| Persistenztest mit Neustart | Daten bleiben nach Absturz/Neustart erhalten (Z3) | `persistenz-snapshot.mjs` | Prozess muss bewusst beendet werden (manueller Schritt), Vergleich automatisiert per Hash |
| Code-Durchsicht | Ursachenanalyse der Befunde, Plausibilisierung nicht ausführbarer Fälle (A9) | Quellcode `Tempus.Web`, `Tempus.Core` | Ergänzend, ersetzt keine Ausführung |

## 7 Testdaten

Die Testdaten sind in den Skripten und Testfällen festgelegt; jede Suite legt ihre Daten selbst an (Notiz mit Laufkennung `AT…` bzw. `BT…`) und entfernt sie am Ende wieder.

| Klasse | Beispiele (Auszug) |
|---|---|
| Normalfall | 08:00–12:30, 30 min Pause, Projekt Kundenportal; mehrere Buchungen pro Tag; Ferien/Krankheit/Gleitzeitabbau/unbezahlter Urlaub je 1 Tag; Teilzeit 60 % (Mo/Di/Do 8 h); Stundenlohn CHF 30.00 |
| Grenzfall | Anschlussbuchung 12:30–13:00 (direkt folgend); Ende 24:00; Pause = Anwesenheit − 1; Notiz 300 Zeichen; Datum 2000-01-01/2099-12-31; 29.02. in Schaltjahr; Arbeit an planfreiem Tag; Netto 0 CHF; Betrag 1 000 000.00; negative Korrektur bis Brutto 0; Rundung 0.025 → 0.03; Stempeluhr < 1 min |
| Fehlerfall | Ende vor Beginn; Pause = Anwesenheit; negative Pause; Überschneidung (09:59–11:00 gegen 08:00–10:00); morgen; vor Eintritt; 30.02.; 1999; 25:00, 7.30, 8:00; Notiz 301 Zeichen; unbekanntes Projekt; Typfehler; umgekehrter Abwesenheitszeitraum; unbekannte Art; Betrag mit 3 Dezimalstellen; Abzüge > Brutto; Buchung im abgeschlossenen Monat; fremde ID; fehlende Kopfzeile; 11. Fehlanmeldung |
| Last | 50 Konten (T2: `team01`–`team43` + 7 Rollenkonten; T1: 43 Konten der Liste), je 5 Runden zu 3 Anfragen, Zeitfenster 00:00–01:15 eines vergangenen Tages. **Begründung 43 im Testsystem:** Das Testsystem hat 50 Konten. Die 7 Rollenkonten werden für Rollen-, Abrechnungs- und manuelle Tests verwendet und bekommen keine Lastbuchungen, damit deren Ausgangsdaten unverändert bleiben. HR und Entwicklungsleitung rufen während der Last parallel Stundenliste und Projektbericht ab, so dass 45 Konten gleichzeitig aktiv sind. Lokal, mit frischer Datenkopie, entfällt diese Rücksicht, dort laufen alle 50 Konten. |

**Ausgangszustand wiederherstellen:** T2 – `Testlauf-lokal.ps1` kopiert vor jedem Lauf `Demodaten/tempus.sqlite3` in einen neuen Datenordner (Q07). T1 – die Suiten löschen eigene Buchungen; der Ausgangszustand wird zu Beginn erfasst und am Ende verglichen (ZE-05, AB-09, LP-03, BT-ZE-04).

## 8 Ein- und Ausstiegskriterien, Fehlerklassen

- **Einstieg:** Testsystem erreichbar, Version per Hash bestätigt, Testkonten anmeldbar, Smoke-Test ZE-01 bestanden.
- **Ausstieg:** Alle Testfälle mit Priorität 1–3 mindestens einmal ausgeführt und protokolliert; kritische Befunde gemeldet und, falls korrigiert, nachgetestet.
- **Fehlerklassen:** *kritisch* (falscher Lohn/Saldo oder unberechtigter Zugriff auf Personal-/Lohndaten, Datenverlust) · *hoch* (Rechte- oder Rechenfehler mit begrenztem Personenkreis, Umgehung Vier-Augen-Prinzip) · *mittel* (Leistung unter Soll, Umgehung möglich) · *niedrig* (Bedienbarkeit, Meldungstext).
- **Meldung:** Kritische und hohe Befunde werden sofort mit Reproduktionsschritten an das Entwicklungsteam gemeldet (`04_Fehlerberichte.md`), nach Korrektur wird der betroffene automatisierte Testfall erneut ausgeführt (Retest) und die ganze Suite als Regression.
