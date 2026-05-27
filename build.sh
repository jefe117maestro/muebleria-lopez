#!/bin/bash
set -e

echo "📦 Instalando dependencias Python..."
pip install --upgrade pip
pip install -r requirements.txt

echo "🏗️ Compilando Frontend..."
cd src

if [ ! -d "node_modules" ]; then
    echo "📥 Instalando dependencias Node..."
    npm install
fi

echo "🔨 Compilando con Vite..."
npm run build

cd ..

echo "✅ Build completado exitosamente"
