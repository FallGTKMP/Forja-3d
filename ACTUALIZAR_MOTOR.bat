@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "UP="
for /d %%D in (motor\*) do if exist "%%D\update\update_comfyui.bat" set "UP=%%D\update"
if not defined UP (echo No encuentro el actualizador del motor. & pause & exit /b 1)
echo Actualizando ComfyUI (el motor)...
pushd "%UP%"
call update_comfyui.bat
popd
pause
