<#
.SYNOPSIS
  Führt den kompletten Testlauf gegen eine frische lokale Tempus-Instanz aus.
.DESCRIPTION
  1. Kopiert Demodaten/tempus.sqlite3 in einen neuen, leeren Datenordner (Ausgangszustand wiederherstellen).
  2. Baut Tempus.Web aus dem aktuellen Quellstand und startet es auf http://127.0.0.1:5184 ohne Browser.
  3. Führt die Unit-Tests (Tempus.Core.Tests) und die API-Tests (alle Suiten) aus.
  4. Beendet die Instanz. Ergebnisse liegen unter Softwaretest/Ergebnisse/.
  Voraussetzungen: .NET 10 SDK, Node.js >= 20, freier Port 5184. Es werden keine Zugangsdaten benötigt
  (lokal gilt das im README dokumentierte Demopasswort).
.EXAMPLE
  ./Softwaretest/Testlauf-lokal.ps1
  ./Softwaretest/Testlauf-lokal.ps1 -Suite rr,fe -OhneStempeluhrStopp
#>
param(
  [string]$Suite = 'alle',
  [int]$Port = 5184,
  [switch]$OhneStempeluhrStopp,
  [switch]$OhneUnitTests
)
$ErrorActionPreference = 'Stop'
# -Suite lp,rest ohne Anführungszeichen kommt als 'lp rest' an: wieder mit Komma verbinden
$Suite = ($Suite -split '[\s,]+' | Where-Object { $_ }) -join ','
$root = Split-Path -Parent $PSScriptRoot
$stamp = Get-Date -Format 'yyyy-MM-dd_HHmm'
$ergebnisse = Join-Path $PSScriptRoot 'Ergebnisse'
$daten = Join-Path ([IO.Path]::GetTempPath()) "tempus-testlauf-$stamp"
New-Item -ItemType Directory -Force $daten, $ergebnisse | Out-Null
Copy-Item (Join-Path $root 'Demodaten/tempus.sqlite3') (Join-Path $daten 'tempus.sqlite3')
Write-Host "Ausgangsdaten kopiert nach $daten"

if (-not $OhneUnitTests) {
  dotnet test (Join-Path $PSScriptRoot 'Automatisiert/Tempus.Core.Tests') --logger "trx;LogFileName=unit-tests.trx" --logger "console;verbosity=normal" --results-directory (Join-Path $ergebnisse "${stamp}_unit")
}

dotnet build (Join-Path $root 'Tempus.Web') -v q | Out-Null
# Pfade mit Leerzeichen (z. B. OneDrive) müssen für Start-Process selbst gequotet werden.
$appArgs = "run --no-build --project `"$(Join-Path $root 'Tempus.Web')`" -- --Port $Port --DataDir `"$daten`" --NoBrowser true"
$app = Start-Process dotnet -ArgumentList $appArgs -PassThru -WindowStyle Hidden
try {
  $ok = $false
  for ($i = 0; $i -lt 60 -and -not $ok; $i++) {
    try { Invoke-WebRequest "http://127.0.0.1:$Port/" -UseBasicParsing -TimeoutSec 2 | Out-Null; $ok = $true } catch { Start-Sleep 1 }
  }
  if (-not $ok) { throw "Tempus startet nicht auf Port $Port." }
  $env:TEMPUS_BASE_URL = "http://127.0.0.1:$Port"
  $nodeArgs = @((Join-Path $PSScriptRoot 'Automatisiert/api-tests/tempus-tests.mjs'), '--umgebung', 'lokal', '--suite', $Suite)
  if ($OhneStempeluhrStopp) { $nodeArgs += '--ohne-stoppen' }
  node @nodeArgs
}
finally {
  Remove-Item Env:\TEMPUS_BASE_URL -ErrorAction SilentlyContinue
  Get-CimInstance Win32_Process -Filter "ParentProcessId=$($app.Id)" | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
  Stop-Process -Id $app.Id -Force -ErrorAction SilentlyContinue
  Write-Host "Instanz beendet. Datenordner des Laufs (zur Analyse): $daten"
}
