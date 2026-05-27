@echo off
REM Script de inicio rápido para Windows
REM Abre dos ventanas: una para el backend y otra para el frontend

echo ===============================================
echo  MUEBLERIA LOPEZ - Predictor de Precios
echo ===============================================
echo.
echo Iniciando aplicacion...
echo.

REM Instalar dependencias si no existen
if not exist "venv" (
    echo Creando entorno virtual Python...
    python -m venv venv
)

REM Activar entorno virtual
call venv\Scripts\activate.bat

REM Instalar dependencias Python
echo Instalando dependencias Python...
pip install -r requirements.txt -q

REM Instalar dependencias Node
if not exist "node_modules" (
    echo Instalando dependencias Node...
    call npm install -q
)

REM Abrir terminal para Backend
echo.
echo [1/2] Iniciando Backend (API) en puerto 5000...
start "Backend - API (PUERTO 5000)" cmd /k "python app_completa_backend.py"

REM Esperar un poco para que el backend inicie
timeout /t 3 /nobreak

REM Abrir terminal para Frontend
echo [2/2] Iniciando Frontend en puerto 5173...
start "Frontend - UI (PUERTO 5173)" cmd /k "npm run dev"

echo.
echo ===============================================
echo APLICACION INICIADA!
echo ===============================================
echo.
echo Abre tu navegador en:
echo http://localhost:5173/
echo.
echo (Ambas ventanas deben estar activas para que funcione)
echo.
pause
