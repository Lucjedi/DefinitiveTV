@echo off
title DefinitiveTV - TizenBrewInstaller com certificado protegido
echo.
echo  ============================================================
echo   TizenBrewInstaller com certificado protegido
echo  ============================================================
echo   Abre o TizenBrewInstaller e guarda o certificado Samsung,
echo   para a TV nova aceitar atualizacoes sem remover o app.
echo   Esta janela fecha sozinha quando voce fechar o instalador.
echo  ============================================================
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0proteger-certificado.ps1"
if errorlevel 1 pause
