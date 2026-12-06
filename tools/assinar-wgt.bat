@echo off
chcp 65001 >nul
REM ============================================================
REM  DefinitiveTV - so ASSINA o pacote (nao instala)
REM  Depois instale o DefinitiveTV.wgt pelo TizenBrewInstaller
REM  ("Select file to install") ou pelo instalar-na-tv.bat.
REM ============================================================

REM --- AJUSTE ESTAS 2 LINHAS ---
set PERFIL=Lucjedi
set TIZEN=C:\tizen-studio
REM -----------------------------

set CLI=%TIZEN%\tools\ide\bin\tizen.bat
cd /d "%~dp0..\"

echo.
echo [0/2] Aumentando a versao do app (a TV aceita atualizacao)...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$f='%~dp0..\config.xml'; $x=[IO.File]::ReadAllText($f); $m=[regex]::Match($x,'(<widget[^>]*?version=\")(\d+)\.(\d+)\.(\d+)(\")'); if($m.Success){ $n=[int]$m.Groups[4].Value+1; $v=$m.Groups[2].Value+'.'+$m.Groups[3].Value+'.'+$n; $x=$x.Substring(0,$m.Index)+$m.Groups[1].Value+$v+$m.Groups[5].Value+$x.Substring($m.Index+$m.Length); [IO.File]::WriteAllText($f,$x); Write-Host ('Nova versao: '+$v) } else { Write-Host 'Versao nao encontrada no config.xml' }"

echo.
echo [1/2] Preparando arquivos...
if exist build rmdir /s /q build
mkdir build
xcopy /e /i /q css build\css >nul
xcopy /e /i /q js build\js >nul
xcopy /e /i /q img build\img >nul
xcopy /e /i /q fonts build\fonts >nul
copy config.xml build >nul
copy index.html build >nul
copy icon.png build >nul

echo.
echo [2/2] Assinando com o perfil "%PERFIL%"...
call "%CLI%" package -t wgt -s %PERFIL% -- "%~dp0..\build"
if errorlevel 1 goto erro

for %%f in ("%~dp0..\build\*.wgt") do copy /y "%%f" "%~dp0..\DefinitiveTV.wgt" >nul
echo.
echo Pronto! Arquivo assinado: %~dp0..\DefinitiveTV.wgt
pause
exit /b 0

:erro
echo.
echo Nao consegui assinar. Confira o nome do perfil no Certificate Manager
echo e se o Tizen Studio esta em %TIZEN%.
pause
exit /b 1
