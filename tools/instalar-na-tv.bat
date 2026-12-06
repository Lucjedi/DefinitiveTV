@echo off
chcp 65001 >nul
REM ============================================================
REM  DefinitiveTV - assina e instala na TV Samsung
REM  Antes: Tizen Studio instalado, TV em modo desenvolvedor e
REM  certificado Samsung criado no Certificate Manager.
REM ============================================================

REM --- AJUSTE ESTAS 3 LINHAS ---
set TV_IP=192.168.0.50
set PERFIL=Lucjedi
set TIZEN=C:\tizen-studio
REM -----------------------------

set CLI=%TIZEN%\tools\ide\bin\tizen.bat
set SDB=%TIZEN%\tools\sdb.exe
cd /d "%~dp0..\"

echo.
echo [1/4] Conectando na TV %TV_IP%...
"%SDB%" connect %TV_IP%
"%SDB%" devices

echo.
echo [2/4] Gerando o pacote...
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
echo [3/4] Assinando com o perfil "%PERFIL%"...
call "%CLI%" package -t wgt -s %PERFIL% -- "%~dp0..\build"
if errorlevel 1 goto erro

echo.
echo [4/4] Instalando na TV...
for %%f in ("%~dp0..\build\*.wgt") do set WGT=%%~nxf
call "%CLI%" install -n "%WGT%" -s %TV_IP%:26101 -- "%~dp0..\build"
if errorlevel 1 goto erro

echo.
echo Pronto! Procure "DefinitiveTV" nos Apps da TV.
pause
exit /b 0

:erro
echo.
echo Algo deu errado. Confira: IP da TV, modo desenvolvedor com o IP deste PC,
echo nome do perfil de certificado e se a TV aparece no "sdb devices".
pause
exit /b 1
