# DefinitiveTV - Abre o TizenBrewInstaller e protege o certificado Samsung
# O TizenBrewInstaller apaga o certificado depois de cada instalacao (bug: falta um "break").
# Este script guarda uma copia e devolve na hora, para a TV aceitar as atualizacoes sem remover o app.
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$cfg  = Join-Path $env:USERPROFILE 'share\tizenbrewInstallerConfig.json'
$bak  = Join-Path $env:USERPROFILE 'share\tizenbrewInstallerConfig.backup.json'

function Guard {
  if (-not (Test-Path $cfg)) { return }
  $t = ''
  try { $t = [IO.File]::ReadAllText($cfg) } catch { return }
  if ($t -match '"authorCert"\s*:\s*"[^"]{20,}') {
    $old = ''
    if (Test-Path $bak) { $old = [IO.File]::ReadAllText($bak) }
    if ($old -ne $t) {
      [IO.File]::WriteAllText($bak, $t)
      Write-Host (' ' + (Get-Date -Format 'HH:mm:ss') + '  certificado salvo') -ForegroundColor Green
    }
  } elseif (($t -match '"authorCert"\s*:\s*null') -and (Test-Path $bak)) {
    Copy-Item $bak $cfg -Force
    Write-Host (' ' + (Get-Date -Format 'HH:mm:ss') + '  certificado restaurado (o TizenBrewInstaller tinha apagado)') -ForegroundColor Cyan
  }
}

# ---- encontra o TizenBrewInstaller (arquivo .exe ou pasta) ao lado deste script ----
$exe = $null
foreach ($c in @('TizenBrewInstaller-win-x64.exe', 'TizenBrewInstaller-win-x64')) {
  $p = Join-Path $here $c
  if (Test-Path $p -PathType Leaf) { $exe = $p; break }
  if (Test-Path $p -PathType Container) {
    $f = Get-ChildItem $p -Filter '*.exe' -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($f) { $exe = $f.FullName; break }
  }
}
if (-not $exe) {
  $f = Get-ChildItem $here -Filter 'TizenBrewInstaller*.exe' -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1
  if ($f) { $exe = $f.FullName }
}
if (-not $exe) {
  Write-Host ''
  Write-Host ' Nao achei o TizenBrewInstaller nesta pasta:' $here -ForegroundColor Red
  Write-Host ' Coloque este .bat na mesma pasta do TizenBrewInstaller-win-x64.' -ForegroundColor Red
  exit 1
}

Write-Host ''
if (Test-Path $bak) { Write-Host ' Copia do certificado encontrada. Tudo pronto.' -ForegroundColor Green }
else { Write-Host ' Ainda sem copia: faca o login Samsung no TizenBrewInstaller uma vez.' -ForegroundColor Yellow }
Guard

$name = [IO.Path]::GetFileNameWithoutExtension($exe)
if (Get-Process -Name $name -ErrorAction SilentlyContinue) {
  Write-Host ' O TizenBrewInstaller ja estava aberto.'
} else {
  Write-Host ' Abrindo' $exe
  Start-Process -FilePath $exe -WorkingDirectory (Split-Path -Parent $exe) | Out-Null
}
Write-Host ''
Write-Host ' Protegendo o certificado... (esta janela fecha sozinha quando voce fechar o TizenBrewInstaller)'
Write-Host ''

# ---- vigia enquanto o TizenBrewInstaller estiver aberto ----
$gone = 0; $tick = 0
while ($true) {
  Guard
  Start-Sleep -Milliseconds 150
  $tick++
  if ($tick % 13 -eq 0) {
    if (Get-Process -Name $name -ErrorAction SilentlyContinue) { $gone = 0 } else { $gone++ }
    if ($gone -ge 3) { Guard; break }
  }
}
Write-Host ' TizenBrewInstaller fechado. Ate a proxima!'
Start-Sleep -Seconds 2
