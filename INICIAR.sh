#!/bin/bash

# Script de inicio rápido para Linux/Mac
# Abre dos procesos: uno para el backend y otro para el frontend

echo "==============================================="
echo " MUEBLERIA LOPEZ - Predictor de Precios"
echo "==============================================="
echo ""
echo "Iniciando aplicación..."
echo ""

# Crear entorno virtual si no existe
if [ ! -d "venv" ]; then
    echo "Creando entorno virtual Python..."
    python3 -m venv venv
fi

# Activar entorno virtual
source venv/bin/activate

# Instalar dependencias Python
echo "Instalando dependencias Python..."
pip install -r requirements.txt -q

# Instalar dependencias Node
if [ ! -d "node_modules" ]; then
    echo "Instalando dependencias Node..."
    npm install -q
fi

echo ""
echo "Iniciando backend (API en puerto 5000)..."
# Iniciar backend en background
python app_completa_backend.py &
BACKEND_PID=$!

# Esperar un poco para que el backend inicie
sleep 3

echo "Iniciando frontend (UI en puerto 5173)..."
# Iniciar frontend
npm run dev

# Si el usuario cierra el frontend, matar el backend
kill $BACKEND_PID 2>/dev/null

echo ""
echo "Aplicación cerrada."
