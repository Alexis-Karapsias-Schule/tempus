# Fehlerberichte und Befunde

Version aller Befunde: Tempus 1.1.0, Quellstand `009b57c` (Testsystem per Datei-Hash bestätigt). Schweregrad gemäss Testkonzept Kapitel 8. Status: *offen* = mit Reproduktionsschritten dokumentiert und zur Weitergabe an das Entwicklungsteam bereit, noch keine Korrektur bereitgestellt.

| ID | Titel | Risiko | Schweregrad | Status | Nachweis |
|---|---|---|---|---|---|
| B-01 | HR kann das eigene Lohnblatt erstellen, ändern und wieder öffnen | R3 / R2 | **hoch** | offen | RR-09 (T2-Lauf 2026-12-19_1926, im Testsystem bestätigt: Lauf 2026-12-19_2021) |
| B-02 | Typfehler in Zahlenfeldern liefern nur «Eingabe konnte nicht gelesen werden.» (Testsystem: gar keine Meldung) | R4 | niedrig | offen | FE-12 (T2 und T1) |
| B-03 | Testsystem verarbeitet gleichzeitige Anfragen nacheinander; bei 43 gleichzeitigen Personen Anmeldung p95 23 s und 19 Abbrüche | R5 | **hoch** | offen | BT-LP-02, LP-01 (T1-Lauf 2026-12-19_2021) |
| B-04 | Längenfehler der Notiz nennt das Feld nicht | R4 | niedrig (Hinweis) | offen | FE-10, BT-FE-06 |
| B-05 | Tabelle «Letzte Buchungen» in der Smartphone-Ansicht abgeschnitten | R6 | niedrig (Hinweis) | offen | MT-04 |
| B-06 | Nach einem Neustart sind alle Personen abgemeldet | R5 | niedrig (Hinweis) | offen | MT-05 |

---

## B-01 · HR kann das eigene Lohnblatt erstellen, ändern und wieder öffnen

- **Schweregrad:** hoch (Umgehung des Vier-Augen-Prinzips bei Lohndaten; betrifft die HR-Konten, im Testsystem 2 Personen). Am Tag der Feststellung (19.12.2026) als erster Befund dokumentiert, damit er dem Entwicklungsteam sofort weitergegeben werden kann.
- **Anforderung:** Pflichtenheft «Wer darf welche Daten bearbeiten?»: Die Administration nutzt alle HR-Funktionen «einschliesslich der Bearbeitung eigener HR-Vorgänge»; F10: «Für eigene HR-Anträge entscheidet die Administration». Die Anwendung setzt dies für Anträge und Monatsabschluss um (403), aber nicht für das Lohnblatt. Annahme A2 im Testkonzept.
- **Umgebung:** T2, Daten aus `Demodaten/tempus.sqlite3`, Konto `hr` (Elena Rossi, Rolle HR, ID 5). Im Testsystem am 19.12.2026 mit `Testlauf-Testsystem.ps1` (Lauf AT202612191918-c967, HR-Konto gemäss `konfiguration.testsystem.json`) bestätigt: gleiche Antworten 400 «Lohnmodell unbekannt.» bzw. 400 «Kein definitives Lohnblatt vorhanden.» statt 403, d. h. die Rechteprüfung wird auch dort passiert. Der gültige Entwurf (Schritt 2 mit Wert 204) wurde im Testsystem bewusst nicht ausgeführt, um keine Lohndaten anzulegen.
- **Reproduktion:**
  1. Als `hr` anmelden.
  2. `PUT /api/hr/slip/5?month=2026-11` mit Kopfzeile `X-Tempus: 1` und Inhalt `{"arbeitgeber":"Selbstbedienung","modell":"Monatslohn","ansatz":99999,"korrektur":0,"zulagen":0,"sozialbeitraege":0,"pensionskasse":0,"versicherung":0,"steuer":0,"weitere":0,"bemerkung":"","definitiv":false}` senden (entspricht in der Oberfläche: Personalbüro → Person «Elena Rossi» → Lohnblatt erstellen).
  3. `GET /api/hr/slip/5?month=2026-11`.
  4. `POST /api/hr/slip/5/reopen?month=2026-11` (für ein definitives Lohnblatt).
- **Soll:** Schritt 2 und 4 → 403 «Für diese Aktion fehlt die Berechtigung.»; es wird kein Lohnblatt gespeichert. Nur die Administration bearbeitet das Lohnblatt der HR-Person.
- **Ist:** Schritt 2 → 204; Schritt 3 liefert ein gespeichertes Lohnblatt «Grundlohn CHF 99999, erstellt von Elena Rossi». Schritt 4 → 400 «Kein definitives Lohnblatt vorhanden.» (die Rechteprüfung wird also passiert). Zum Vergleich: eigener Antrag bewilligen → 403, eigener Monatsabschluss → 403 (korrekt).
- **Ursache (Code-Durchsicht):** `Tempus.Web/Personalbuero.cs`, Methoden `SaveSlip` und `ReopenSlip` prüfen nur `Hr()` und `Owner(id)`. Die in `Journal.cs` vorhandene Prüfung `Manages(id)` (verbietet HR-Vorgänge an der eigenen Person) wird nicht aufgerufen.
- **Korrekturvorschlag:** In `SaveSlip` und `ReopenSlip` nach `Hr()` zusätzlich `Manages(id)` aufrufen (Methode dafür `internal`/`private` in der partiellen Klasse nutzen). Retest: RR-09 muss bestehen, AS-05/AS-06 dürfen nicht brechen.

## B-02 · Typfehler in Zahlenfeldern liefern nur «Eingabe konnte nicht gelesen werden.»

- **Schweregrad:** niedrig. Die Oberfläche verhindert Text in Zahlenfeldern (`type=number`), betroffen sind andere Clients oder manipulierte Anfragen.
- **Reproduktion:** Als Mitarbeit `POST /api/entries` mit `{"day":"<Tag>","from":"13:00","to":"14:00","pause":"zehn","projectId":1,"note":""}`.
- **Soll (Q03):** Meldung bezeichnet den Anlass, z. B. «Pause bitte als ganze Zahl in Minuten eingeben.»
- **Ist:** T2: 400 «Eingabe konnte nicht gelesen werden.». T1 (Testsystem, Lauf AT202612191918-c967): 400 ohne Meldungstext. In beiden Fällen keine Datenänderung (Vorher/Nachher identisch, korrekt).
- **Ursache:** `Program.cs`, Ausnahmebehandlung für `BadHttpRequestException` liefert einen allgemeinen Text.

## B-03 · Testsystem verarbeitet gleichzeitige Anfragen nacheinander

- **Schweregrad:** hoch (Soll A1 bei Spitzenlast im Testsystem deutlich verfehlt, Abbrüche von Anfragen; kein Datenverlust). Ursprünglich «mittel», nach LP-01 im Testsystem hochgestuft.
- **Umgebung:** T1, HTTPS über die Eingangsseite. Messung 1: Browser-Skript, Sitzung `nora.keller`, 19.12.2026 19:17. Messung 2: `Testlauf-Testsystem.ps1`, Lauf AT202612191918-c967, 19.12.2026 20:18–20:21, 43 Lastkonten.
- **Reproduktion:** Browser-Skript BT-LP-02 (30 gleichzeitige `GET /api/state`) bzw. `Testlauf-Testsystem.ps1 -Suite lp` (43 Personen melden sich gleichzeitig an, je 5 Runden lesen/buchen/kontrollieren, dazu HR-Liste und Projektbericht).
- **Soll (A1):** Anmeldung p95 ≤ 3 s, Lesen p95 ≤ 1 s, Schreiben p95 ≤ 1,5 s, Auswertungen p95 ≤ 3 s, keine Anfrage > 5 s, 0 Fehler.
- **Ist Messung 1:** Einzelabruf rund 40 ms. 6 gleichzeitige Abrufe: 41, 83, 117, 156, 187, 220 ms (linearer Anstieg um rund 35 ms je wartender Anfrage). 30 gleichzeitige: Median 572 ms, p95 1090 ms, max 1127 ms. Alle Antworten 200.
- **Ist Messung 2 (LP-01):** Anmeldung n=43, Median 14,4 s, p95 23,0 s, max 24,1 s, davon 2 Anmeldungen mit Netzwerkabbruch. Lesen n=410, Median 201 ms, p95 10,1 s, max 13,5 s. Schreiben n=205, Median 125 ms, p95 1,49 s (knapp im Soll), max 7,1 s. Auswertungen p95 2,2 s (im Soll). Insgesamt 19 Fehler; die protokollierten ersten 15 sind 2 Anmeldungen und 13 Lesezugriffe mit Netzwerkabbruch (Status 0). Durchsatz 14 Anfragen/s. **Kein Datenverlust:** alle 205 bestätigten Buchungen waren gespeichert, bei zeitgleichen Überschneidungen blieb genau eine (LP-02). Beim anschliessenden Aufräumen (LP-03) wurden 206 Testbuchungen gelöscht (205 + 1 aus LP-02, also vollständig); die parallele Schlusskontrolle brach mit einem Netzwerkfehler ab.
- **Vergleich:** Lokal (T2) mit 50 Personen gleichzeitig: Anmeldung p95 249 ms, Lesen p95 72 ms, Schreiben p95 124 ms, 0 Fehler (LP-01 im Lauf AT202612191826-8759 bestanden). Gleicher Programmstand. Die Engpässe treten also nur im Testsystem auf; vermutete Ursachen sind die Serverausstattung (CPU für die Passwortprüfung bei der Anmeldung) und ein vorgeschalteter Proxy, der Verbindungen begrenzt oder abbricht. Das ist nicht bewiesen und muss vom Betrieb geprüft werden.
- **Bewertung:** Der Wert ist ein Spitzenlastfall (alle melden sich in derselben Sekunde an). Im Alltag melden sich Personen zeitlich verteilt an. Trotzdem ist im Testsystem nicht nachgewiesen, dass die Anforderung «auch bei gleichzeitiger Nutzung ausreichend schnell und stabil» erfüllt ist.
- **Empfehlung an Betrieb/Entwicklung:** Serverressourcen und Proxy-Einstellungen (Verbindungsgrenzen, Zeitlimits) des Testsystems prüfen, die Zielumgebung vor der Einführung mit `-Suite lp,rest` erneut messen, A1 mit der Auftraggeberschaft bestätigen. Die Skripte wurden angepasst: Das Aufräumen läuft jetzt nacheinander mit Wiederholung bei Netzwerkfehlern, die neue Suite `rest` (RD-01) prüft alle Konten auf verbliebene Testbuchungen.
## B-04 · Längenfehler der Notiz nennt das Feld nicht (Hinweis)

- **Ist:** Bei 301 Zeichen Notiz erscheint «Text muss zwischen 0 und 300 Zeichen lang sein.» Daten bleiben unverändert (korrekt). Bei mehreren Textfeldern (z. B. Lohnblatt: Arbeitgeber, Bemerkung) ist unklar, welches Feld gemeint ist.
- **Soll (Q03):** «Notiz darf höchstens 300 Zeichen lang sein.» bzw. Feldname nennen. In der Oberfläche ist die Länge zusätzlich begrenzt, darum nur Hinweis.

## B-05 · Tabelle «Letzte Buchungen» in der Smartphone-Ansicht abgeschnitten (Hinweis)

- **Umgebung:** 375 × 812 px, Konto `luca`, MT-04.
- **Ist:** Die Spalte «Ende» ist angeschnitten; die Tabelle lässt sich waagrecht scrollen (Bildlaufleiste sichtbar). Navigation, Kennzahlen und Formulare sind gut bedienbar.
- **Soll (Q03):** Tabellen passen sich der Breite an. Vorschlag: auf schmalen Bildschirmen Kartenansicht oder weniger Spalten.

## B-06 · Nach einem Neustart sind alle Personen abgemeldet (Hinweis)

- **Ist:** Sitzungen und Anmeldezähler werden nur im Arbeitsspeicher gehalten (`Program.cs`). Nach Neustart (MT-05) bleiben alle Daten erhalten, aber alle Personen müssen sich neu anmelden; laufende Eingaben in offenen Dialogen gehen verloren. Eine laufende Stempeluhr bleibt erhalten (Tabelle `timers`).
- **Bewertung:** Kein Widerspruch zum Pflichtenheft; für den Betrieb (Wartungsfenster ausserhalb der Arbeitszeit) zu berücksichtigen.

---

## Geprüfte Verdachtsfälle ohne Befund

| Verdacht | Ergebnis |
|---|---|
| Fehlermeldung bleibt nach Korrektur im Dialog stehen (MT-02) | Kein Fehler: Während der Anfrage ist «Speichern» kurz deaktiviert und die alte Meldung sichtbar; nach der Antwort erscheint die neue, zutreffende Meldung. |
| Schreibzugriffe hinter dem HTTPS-Zugang würden an der Herkunftsprüfung scheitern | Kein Fehler: Erfassen, Ändern und Löschen im Testsystem funktionieren (MT-01, BT-*). |
| Projektleitung erhält über den Projektbericht Personaldaten | Kein Fehler: Beteiligte enthalten nur ID, Name und Minuten (RR-04). |
| Zeitgleiche überlappende Buchungen erzeugen Doppelbuchungen (Q06) | Kein Fehler: genau eine Buchung bleibt (LP-02, BT-LP-01). |
