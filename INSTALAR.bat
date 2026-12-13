@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
cd /d "%~dp0"
title Forja 3D - Instalador
echo ==================================================
echo   Forja 3D - Instalador
echo   Motor: ComfyUI portable + TRELLIS.2 / Pixal3D
echo ==================================================
echo.
set "R=%~dp0"
if not "%R: =%"=="%R%" (
  echo [AVISO] La carpeta tiene espacios: %R%
  echo         El motor 3D puede fallar con espacios. Mejor algo como C:\Forja3D\
  echo.
  pause
)
where curl >nul 2>nul || (echo [ERROR] No encuentro curl. Necesitas Windows 10 1803 o superior. & pause & exit /b 1)

set "YA="
for /d %%D in (motor\*) do if exist "%%D\ComfyUI\main.py" set "YA=%%D"
if defined YA (
  echo El motor ya esta instalado en !YA!
  goto modelos
)

if not exist motor mkdir motor
echo Que tarjeta grafica tienes?
echo   N = NVIDIA RTX 20 / 30 / 40 / 50 o GTX 16  (recomendado)
echo   V = NVIDIA vieja: GTX 10 (1050, 1060, 1070, 1080)
echo   A = AMD Radeon RX
echo   I = Intel Arc
echo   C = Sin tarjeta dedicada (solo procesador, muy lento)
choice /c NVAIC /n /m "Elige N, V, A, I o C: "
set "G=%errorlevel%"
set "PAQ=nvidia"
if "%G%"=="2" set "PAQ=nvidia_cu126"
if "%G%"=="3" set "PAQ=amd"
if "%G%"=="4" set "PAQ=intel"
set "ARCH=ComfyUI_windows_portable_%PAQ%.7z"
if "%G%"=="5" (set "PAQ=nvidia" & set "ARCH=ComfyUI_windows_portable_nvidia.7z")
echo.
echo [1/3] Descargando 7-Zip (descompresor, 600 KB)...
curl -L --fail -o motor\7zr.exe https://www.7-zip.org/a/7zr.exe || (echo [ERROR] No se pudo descargar 7zr.exe & pause & exit /b 1)

echo [2/3] Descargando %ARCH% (unos 2 GB, se puede reanudar)...
curl -L --fail -C - -o motor\comfyui.7z https://github.com/Comfy-Org/ComfyUI/releases/latest/download/%ARCH%
if errorlevel 1 (echo [ERROR] Fallo la descarga. Vuelve a ejecutar INSTALAR.bat para reanudar. & pause & exit /b 1)

echo [3/3] Descomprimiendo...
motor\7zr.exe x motor\comfyui.7z -omotor -y >nul || (echo [ERROR] No se pudo descomprimir. Borra motor\comfyui.7z y repite. & pause & exit /b 1)
del motor\comfyui.7z
>motor\paquete.txt echo %PAQ%
echo Motor instalado (%PAQ%).

:modelos
echo.
echo Los modelos 3D pesan varios GB. Puedes bajarlos ahora o dejar que la app
echo los descargue sola la primera vez que uses cada modo.
echo.
echo   T = todos (1 imagen Pixal3D + TRELLIS.2 + varias vistas)
echo   P = solo 1 imagen con Pixal3D (recomendado para empezar)
echo   N = ninguno por ahora
choice /c TPN /n /m "Elige T, P o N: "
set "OP=%errorlevel%"
set "PY="
for /d %%D in (motor\*) do if exist "%%D\python_embeded\python.exe" set "PY=%%D\python_embeded\python.exe"
if not defined PY for /d %%D in (motor\*) do if exist "%%D\python_embedded\python.exe" set "PY=%%D\python_embedded\python.exe"
if not defined PY (echo [ERROR] No encuentro el Python del motor. & pause & exit /b 1)
if "%OP%"=="1" "%PY%" -s app\inicio.py --descargar todo
if "%OP%"=="2" "%PY%" -s app\inicio.py --descargar pixal3d

echo.
echo ==================================================
echo  Listo. Abre la app con ABRIR.bat
echo  La primera vez la app te pedira tu hardware (lo puede detectar sola).
echo  Si el motor da error de CUDA o ROCm, actualiza el driver de tu tarjeta.
echo ==================================================
pause
