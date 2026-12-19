# Softwaretest Tempus 1.1.0 (Gruppe g08)

Testkonzept, Testfälle, Testskripte, Testdaten, Ergebnisse und Empfehlung zum Softwaretest von Tempus 1.1.0 (Quellstand `009b57c`). Der Anwendungscode im übrigen Repository wurde für den Test **nicht verändert**.

## Inhalt

| Datei / Ordner | Inhalt |
|---|---|
| [01_Testkonzept.md](01_Testkonzept.md) | Risikoanalyse mit Prioritäten, Testziele mit prüfbarem Soll, Annahmen und offene Fragen, Rollen-Soll-Matrix, Testmethoden, Testdaten, Ein-/Ausstiegskriterien |
| [02_Testfaelle.md](02_Testfaelle.md) | Alle Testfälle mit Rolle, Testdaten, Schritten und Soll (inkl. Handrechnung des Abrechnungsszenarios und manuelle Testfälle MT-01 bis MT-05) |
| [03_Testprotokoll.md](03_Testprotokoll.md) | Alle ausgeführten Läufe mit Version, Umgebung, Status und Ist-Werten |
| [04_Fehlerberichte.md](04_Fehlerberichte.md) | Befunde B-01 bis B-06 mit Reproduktion, Soll/Ist, Schweregrad |
| [05_Testbericht_und_Empfehlung.md](05_Testbericht_und_Empfehlung.md) | Ergebnis je Risiko, Restrisiken, Empfehlung zur Einführung |
| `Automatisiert/Tempus.Core.Tests/` | xUnit-Komponententests der Rechenregeln (`Arbeitszeit`, `Lohn`) |
| `Automatisiert/api-tests/` | Node.js-Testsuite über die HTTP-Schnittstelle (`tempus-tests.mjs`, `lib.mjs`), Konfigurationen je Umgebung, Persistenztest |
| `Automatisiert/browser/testsystem-mitarbeit.js` | Skript für die Entwicklerkonsole einer angemeldeten Mitarbeit-Sitzung im Testsystem |
| `Testlauf-lokal.ps1` | Kompletter, wiederholbarer Lauf gegen eine frische lokale Instanz |
| `Testlauf-Testsystem.ps1` | Lauf gegen das Testsystem mit verdeckter Eingabe der Zugangsdaten |
| `Ergebnisse/` | Ergebnisse je Lauf (`<Datum>_<Zeit>_<Umgebung>_<Suiten>/ergebnis.md` und `.json`, `unit-tests.trx`), Bildschirmfotos unter `Nachweise/` |

## Voraussetzungen

- Windows mit PowerShell 5.1 oder neuer
- .NET 10 SDK (getestet mit 10.0.403)
- Node.js 20 oder neuer (getestet mit 22.19.0), keine weiteren Pakete nötig
- Freier Port 5184 für den lokalen Lauf

## Tests ausführen

### 1. Lokal (empfohlen, vollständig wiederholbar)

```powershell
./Softwaretest/Testlauf-lokal.ps1
```

Das Skript kopiert `Demodaten/tempus.sqlite3` in einen neuen temporären Datenordner (Ausgangszustand), führt die Unit-Tests aus, baut und startet Tempus auf `http://127.0.0.1:5184`, führt alle API-Suiten aus und beendet die Instanz wieder. Dauer rund 1–2 Minuten (der Stempeluhrtest wartet 61 Sekunden).

Optionen: `-Suite ze,fe,rr,si,ab,as,lp` (Auswahl), `-OhneStempeluhrStopp` (spart die Wartezeit), `-OhneUnitTests`, `-Port`.

Nur die Unit-Tests:

```powershell
dotnet test Softwaretest/Automatisiert/Tempus.Core.Tests
```

Nur die API-Suite gegen eine bereits laufende lokale Instanz:

```powershell
node Softwaretest/Automatisiert/api-tests/tempus-tests.mjs --umgebung lokal --suite alle
```

### 2. Testsystem

```powershell
./Softwaretest/Testlauf-Testsystem.ps1
```

Das Skript fragt Benutzername und Passwort der Eingangsseite sowie das Anfangspasswort der Testkonten verdeckt ab, übergibt sie nur als Umgebungsvariablen (`TEMPUS_BASIC_USER`, `TEMPUS_BASIC_PASSWORT`, `TEMPUS_PASSWORT`) an den Testprozess und entfernt sie danach. Standardsuiten: `ze,fe,rr,si,ab,lp,rest` (Dauer rund 3–5 Minuten). `rest` (RD-01) meldet sich am Schluss nacheinander mit allen Konten an und entfernt verbliebene Testbuchungen früherer Läufe; andere Buchungen bleiben unberührt. Nur diese Kontrolle: `-Suite rest`. Das Abrechnungsszenario mit Kontoanlage (AS) läuft im Testsystem bewusst nicht.

Am besten in einem bereits geöffneten PowerShell-Fenster im Projektordner starten. Bei Start über Rechtsklick → «Mit PowerShell ausführen» wartet das Skript am Ende auf Enter, damit die Ausgabe lesbar bleibt. Falls Windows die Ausführung blockiert: `powershell -ExecutionPolicy Bypass -File .\Softwaretest\Testlauf-Testsystem.ps1`.

### 3. Browser-Skript im Testsystem (ohne Passworteingabe)

1. Im Browser im Testsystem mit einem Mitarbeit-Konto angemeldet sein.
2. Entwicklerkonsole öffnen (F12), Inhalt von `Automatisiert/browser/testsystem-mitarbeit.js` einfügen und ausführen.
3. Die Konsole gibt eine Ergebnistabelle aus; das Skript räumt seine Buchungen selbst wieder auf.

### 4. Persistenz nach Neustart (ZE-07)

```powershell
node Softwaretest/Automatisiert/api-tests/persistenz-snapshot.mjs speichern
```

Danach die lokale Instanz beenden und neu starten (gleicher Datenordner), dann:

```powershell
node Softwaretest/Automatisiert/api-tests/persistenz-snapshot.mjs vergleichen
```

### 5. Manuelle Testfälle

MT-01 bis MT-05 nach `02_Testfaelle.md` durchführen und Ergebnis mit Bildschirmfotos unter `Ergebnisse/<Datum>_<Zeit>_manuell/` ablegen.

## Ausgangszustand und Testdaten

- Lokal wird bei jedem Lauf eine frische Kopie der Demodaten verwendet; das Original bleibt unverändert.
- Im Testsystem legen die Tests Buchungen nur an vergangenen Dezembertagen an und löschen sie am Ende jeder Suite. Der Ausgangszustand wird zu Beginn erfasst und am Ende verglichen. Abwesenheitsanträge können fachlich nicht gelöscht werden und bleiben als «Zurückgezogen» bzw. «Widerrufen» stehen.
- Testpersonen und -daten sind in `01_Testkonzept.md` Kapitel 7 und in den Konfigurationsdateien beschrieben.

## Umgang mit Zugangsdaten

Zugangsdaten des Testsystems stehen in **keiner** Datei dieses Ordners. In `konfiguration.testsystem.json` sind nur Logins hinterlegt. `konfiguration.lokal.json` enthält ausschliesslich das öffentliche Demopasswort aus dem README des Repositorys.

## Zuordnung zum Bewertungsraster

| Kriterium | Wo nachgewiesen |
|---|---|
| Risiken und Prioritäten | Testkonzept Kap. 2 |
| Testziele | Testkonzept Kap. 3 |
| Testmethoden | Testkonzept Kap. 6 |
| Zeiterfassung | Testfälle ZE, MT-01/04/05; Protokoll Kap. 4–6 |
| Abrechnung | Testfälle AB, AS, UT; Protokoll Kap. 3–4 |
| Rollenrechte | Testfälle RR, SI, BT-RR-01; Befund B-01 |
| Fehleingaben | Testfälle FE, BT-FE, MT-02; Befunde B-02, B-04 |
| Gleichzeitige Nutzung | Testfälle LP, BT-LP; Befund B-03 |
| Wiederholbarkeit | `Testlauf-lokal.ps1`, `Testlauf-Testsystem.ps1`, Konfigurationen, dieses README |
| Ergebnisnachweise | `Ergebnisse/`, `03_Testprotokoll.md`, `05_Testbericht_und_Empfehlung.md` |
