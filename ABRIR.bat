@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Forja 3D
set "PY="
for /d %%D in (motor\*) do if exist "%%D\python_embeded\python.exe" set "PY=%%D\python_embeded\python.exe"
if not defined PY for /d %%D in (motor\*) do if exist "%%D\python_embedded\python.exe" set "PY=%%D\python_embedded\python.exe"
if not defined PY (echo Primero ejecuta INSTALAR.bat & pause & exit /b 1)
"%PY%" -s app\inicio.py
pause
