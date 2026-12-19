<#
.SYNOPSIS
  Führt die API-Tests gegen die bereitgestellte Testumgebung (g08.ina3b.gbssg.ch) aus.
.DESCRIPTION
  Die Zugangsdaten werden nur zur Laufzeit abgefragt (verdeckte Eingabe), als Umgebungsvariablen an
  den Testprozess übergeben und danach wieder entfernt. Sie werden nirgends gespeichert oder protokolliert.
  Standard: alle Suiten ausser dem Abrechnungsszenario mit Kontoanlage (AS), das in der Testumgebung
  Konten anlegen würde, und anschliessend die Restdatenkontrolle (rest). Alle Testbuchungen werden am Ende
  jeder Suite gelöscht; Abwesenheitsanträge bleiben als «Zurückgezogen» bzw. «Widerrufen» im Verlauf stehen.
  Das Fenster bleibt am Ende offen (auch bei Start über Rechtsklick > «Mit PowerShell ausführen»).
.EXAMPLE
  ./Softwaretest/Testlauf-Testsystem.ps1
  ./Softwaretest/Testlauf-Testsystem.ps1 -Suite lp,rest -Benutzer 43 -Runden 5
  ./Softwaretest/Testlauf-Testsystem.ps1 -Suite rest     # nur Restdatenkontrolle
#>
param(
  [string]$Suite = 'ze,fe,rr,si,ab,lp,rest',
  [int]$Benutzer = 43,
  [int]$Runden = 5,
  [switch]$OhnePause
)
$ErrorActionPreference = 'Stop'
# -Suite lp,rest ohne Anführungszeichen kommt als 'lp rest' an: wieder mit Komma verbinden
$Suite = ($Suite -split '[\s,]+' | Where-Object { $_ }) -join ','
function Read-Geheim([string]$frage) {
  $s = Read-Host $frage -AsSecureString
  return [Net.NetworkCredential]::new('', $s).Password
}
$code = 1
try {
  if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw 'Node.js wurde nicht gefunden. Bitte Node.js 20 oder neuer installieren.' }
  $env:TEMPUS_BASIC_USER = Read-Host 'Benutzername der Eingangsseite (Basic Auth)'
  $env:TEMPUS_BASIC_PASSWORT = Read-Geheim 'Passwort der Eingangsseite'
  $env:TEMPUS_PASSWORT = Read-Geheim 'Anfangspasswort der Anwendungskonten'
  Write-Host "Testlauf startet (Suiten $Suite). Dauer rund 3-5 Minuten ..." -ForegroundColor Cyan
  node (Join-Path $PSScriptRoot 'Automatisiert/api-tests/tempus-tests.mjs') --umgebung testsystem --suite $Suite --benutzer $Benutzer --runden $Runden
  $code = $LASTEXITCODE
  if ($code -eq 0) { Write-Host 'Alle Fälle bestanden.' -ForegroundColor Green }
  else { Write-Host 'Mindestens ein Fall nicht bestanden oder mit Fehler (Details im Protokollordner oben).' -ForegroundColor Yellow }
}
catch {
  Write-Host "Abbruch: $($_.Exception.Message)" -ForegroundColor Red
}
finally {
  Remove-Item Env:\TEMPUS_BASIC_USER, Env:\TEMPUS_BASIC_PASSWORT, Env:\TEMPUS_PASSWORT -ErrorAction SilentlyContinue
  if (-not $OhnePause) { Read-Host 'Fertig. Enter drücken, um das Fenster zu schliessen' | Out-Null }
}
exit $code
