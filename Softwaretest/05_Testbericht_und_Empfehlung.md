# Testbericht und Empfehlung zur Einführung

Testobjekt: Tempus 1.1.0, Quellstand `009b57c` · Testzeitraum: 19.–20.12.2026 · Version im Testsystem: Frontend per Hash identisch, Serverstand indirekt bestätigt (Testprotokoll Kap. 1) · Grundlagen: `01_Testkonzept.md`, `02_Testfaelle.md`, `03_Testprotokoll.md`, `04_Fehlerberichte.md`.

## 1. Kurzfassung

Tempus erfüllt die Kernanforderungen der Zeiterfassung, der Monatsabrechnung und der Rollenrechte in den ausgeführten Tests weitgehend. Von 177 ausgeführten Testfällen (51 Unit, 57 API lokal, 50 API im Testsystem mit allen Rollen inkl. Restdatenkontrolle, 14 Browser im Testsystem, 5 manuell) sind 170 bestanden. Gefunden wurden ein Rechteproblem mit Schweregrad **hoch** (B-01: die HR-Person kann ihr eigenes Lohnblatt bearbeiten und wieder öffnen; lokal und im Testsystem nachgewiesen; die Vorgabe ist an dieser Stelle nicht eindeutig, das Vier-Augen-Risiko besteht aber), ein Leistungsproblem des Testsystems bei gleichzeitiger Nutzung (B-03, **hoch**: bei 43 gleichzeitigen Anmeldungen p95 23 s und Abbrüche, aber kein Datenverlust) sowie ein unpräziser Meldungstext (B-02, **niedrig**). Drei weitere Punkte sind Hinweise ohne Fehlercharakter.

**Empfehlung: Einführung mit Auflagen.** Die Zeiterfassung kann eingeführt werden. Die Lohnblattfunktion darf erst produktiv genutzt werden, wenn B-01 korrigiert und nachgetestet ist oder organisatorisch geregelt ist, dass das Lohnblatt der HR-Person ausschliesslich durch die Administration bearbeitet wird. Vor der Einführung muss zudem die Leistung der Zielumgebung bei gleichzeitiger Nutzung verbessert und erneut gemessen werden (lokal ist sie mit Abstand ausreichend, im Testsystem nicht), und das Antwortzeit-Soll (A1) ist zu bestätigen.

## 2. Ergebnis je Risiko

| Risiko (Priorität) | Geprüft | Ergebnis | Befunde | Lücken |
|---|---|---|---|---|
| R2 Abrechnung (1) | Teilzeit 60 %, alle vier Abwesenheitsarten, Arbeit an planfreiem Tag, Korrektur mit Wirkung auf Projekt- und Monatssumme, Monatsabschluss, Lohnblatt (Stunden- und Monatslohn), Wiederöffnung; Sollwerte von Hand nachgerechnet; 19 Unit-Testgruppen für die Rechenregeln | AB-01–09 lokal und im Testsystem, AS-01–06, UT-AZ/UT-LO: alle bestanden; Handrechnung AS-02 (Soll 5760, Gutschrift 1440, Arbeit 1170, Differenz −3150) und AS-05 (1260.00 / 1280.00 / 1245.00) exakt getroffen | keine Rechenfehler | Lohnblatt nur lokal geprüft (keine Kontoanlage im Testsystem); Feiertage gemäss F08 ohne Kalender (A4, fachlich bestätigen); Inhalt CSV-Export und Druck nicht geprüft |
| R3 Rollenrechte (1) | Vollständige Rollen-Matrix für Mitarbeit, Projektleitung, Entwicklungsleitung, HR, Administration; Lesen und Ändern getrennt; Sitzungs- und Herkunftsschutz, Anmeldebegrenzung, Passwortwechsel | RR-01–08, RR-10, RR-11, SI-01–06, BT-RR-01 lokal bestanden; im Testsystem RR-01–08, RR-10 und SI-01–05 (inkl. Secure-Flag) bestanden; RR-09 lokal und im Testsystem **nicht bestanden** | **B-01 (hoch):** HR kann eigenes Lohnblatt speichern und wieder öffnen (Vier-Augen-Prinzip umgangen) | Leitungswechsel (RR-11) und Passwortwechsel (SI-06) nur lokal, um Testsystemkonten nicht zu verändern |
| R1 Zeiterfassung (2) | Erfassen, Ändern, Löschen, mehrere Buchungen, Ende 24:00, Stempeluhr inkl. Doppelstart/Verwerfen, Persistenz über neue Sitzung, Fehleingabe und Neustart; Büro (lokal), Homeoffice (Testsystem über Internet), unterwegs (Smartphone-Ansicht) | ZE-01–06, BT-ZE-01–04, MT-01, MT-04, MT-05 bestanden | B-06 (Hinweis): nach Neustart müssen sich alle neu anmelden | Stempeluhr über Mitternacht (F05) und Sitzungsablauf 12 h nicht ausgeführt; echtes Smartphone/VPN nicht getestet |
| R4 Fehleingaben (3) | 16 Validierungsfälle API (lokal und im Testsystem), 6 per Browser-Skript im Testsystem, 2 in der Oberfläche; jeweils Vorher-/Nachher-Vergleich der Daten | 36 von 38 API/Browser-Fällen bestanden, MT-02 bestanden; in keinem Fall gingen gespeicherte Daten verloren | B-02 (niedrig): Typfehler mit allgemeiner Meldung, im Testsystem ganz ohne Meldung; B-04 (Hinweis): Notizmeldung ohne Feldname | Typfehler sind über die normale Oberfläche kaum auslösbar (Zahlenfeld), Wirkung gering |
| R5 Gleichzeitige Nutzung (4) | Lokal 50 und im Testsystem 43 Personen gleichzeitig mit je 5 Buchungen; 10 zeitgleiche überlappende Buchungen lokal und im Testsystem; 30 parallele Abrufe im Testsystem | Lokal alle Soll-Werte deutlich unterschritten (Lesen p95 72 ms, Schreiben p95 124 ms, 0 Fehler). Im Testsystem Anmeldung p95 23 s, Lesen p95 10 s, 19 Abbrüche; Schreiben und Auswertungen im Soll. Überall kein Datenverlust, beim Wettlauf genau eine Buchung gespeichert | **B-03 (hoch):** Testsystem bearbeitet gleichzeitige Anfragen nacheinander und bricht unter Spitzenlast Anfragen ab | Ursache (Server/Proxy) nicht geklärt; Soll-Werte sind Annahme A1; Restdaten nach dem Lasttest mit RD-01 geprüft: keine |
| R6 Bedienbarkeit (5) | Desktop und Smartphone-Ansicht 375 px, Statusanzeigen, Meldungen im Dialog | MT-02, MT-03, MT-04 bestanden | B-05 (Hinweis): Tabelle auf Smartphone angeschnitten | Andere Browser (Firefox, Safari), Barrierefreiheit nicht geprüft |

## 3. Offene Befunde

| Nr. | Schweregrad | Kurzbeschreibung | Auflage |
|---|---|---|---|
| B-01 | hoch | HR kann eigenes Lohnblatt speichern und wieder öffnen. Die Vorgabe ist nicht eindeutig (Spezifikationslücke), es entsteht aber ein Vier-Augen-Risiko bei Lohndaten; technisch fehlt die Prüfung `Manages(id)` in `SaveSlip`/`ReopenSlip` (`Personalbuero.cs`) | Regel mit der Auftraggeberschaft klären (A2); falls Vier-Augen-Prinzip gilt, vor produktiver Nutzung der Lohnblätter korrigieren und RR-09 nachtesten, bis dahin organisatorische Regel |
| B-03 | hoch | Testsystem serialisiert gleichzeitige Anfragen, Abbrüche bei 43 gleichzeitigen Anmeldungen | Server/Proxy der Zielumgebung prüfen und verbessern, danach `-Suite lp,rest` erneut ausführen; A1 bestätigen |
| B-02 | niedrig | Bei Typfehlern liefert der Server im Produktionsbetrieb keinen Meldungstext (im Entwicklungsmodus nur einen allgemeinen) | bei nächster Version verbessern |
| B-04, B-05, B-06 | Hinweis | Feldname in Längenmeldung, Tabelle auf Smartphone, Abmeldung nach Neustart | Verbesserungsvorschläge, keine Auflage |

## 4. Nicht oder nur teilweise getestet (Restrisiken)

- Leistung im Testsystem nach einer Verbesserung der Serverumgebung.
- Freigabe für Smartphone/VPN über HTTPS im Firmennetz (Q05), Start des Windows-Pakets (Q04), Datenmigration (Q08).
- Sitzungsablauf nach 12 Stunden, Stempeluhr über Mitternacht (F05).
- Inhalt von CSV-Export und Druckansicht, andere Browser, Barrierefreiheit.
- Feiertage: Tempus rechnet gemäss F08 auch an Feiertagen mit vollem Soll; das ist spezifikationsgemäss, aber fachlich zu bestätigen.

## 5. Bewertung der Ausstiegskriterien

Die Ausstiegskriterien aus Testkonzept Kapitel 8 sind **teilweise** erfüllt: Alle Testfälle der Prioritäten 1 bis 3 wurden lokal mindestens einmal ausgeführt und protokolliert, und der kritischste Befund ist mit Reproduktion, Ursache und Korrekturvorschlag dokumentiert. Die Rollentests wurden lokal und im Testsystem für alle Rollen ausgeführt. Nicht erfüllt ist der Nachtest von B-01 und B-03, weil dafür noch keine Korrektur vorliegt.

## 6. Empfehlung

**Einführung mit Auflagen**, in dieser Reihenfolge:

1. Regel A2 klären und B-01 entsprechend korrigieren (Prüfung analog zu Monatsabschluss und Anträgen ergänzen) und mit `Testlauf-lokal.ps1` nachtesten (RR-09 muss bestehen, übrige Suite als Regression).
2. Leistung der Zielumgebung verbessern (Serverressourcen, Proxy-Verbindungen und Zeitlimits) und mit `Testlauf-Testsystem.ps1 -Suite lp,rest` nachweisen, dass LP-01 besteht.
3. Antwortzeit-Soll A1 und die Regel A2 (eigenes Lohnblatt der HR-Person nur durch Administration) mit der Auftraggeberschaft bestätigen; Testserver bei Bedarf anpassen (B-03).
4. Vor dem Produktivstart Q04/Q05 (Paketstart und HTTPS-Freigabe) in der Zielumgebung kurz prüfen.

Werden Punkt 1 und 2 erfolgreich abgeschlossen, bestehen aus Sicht des Testteams keine Gründe gegen eine vollständige Einführung.
