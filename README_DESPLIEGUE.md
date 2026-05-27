# Mueblería López - Aplicación ML de Predicción de Ventas

## 📋 Descripción

Aplicación web full-stack que utiliza Machine Learning para predecir ventas y analizar datos históricos de una mueblería. Implementa el ciclo completo CRISP-DM.

**Stack Tecnológico:**
- **Backend**: Flask 2.3.3 (Python)
- **Frontend**: React 18 + Vite 5.4
- **ML**: scikit-learn 1.3.1, pandas 2.0.3
- **Hosting**: Railway.app (gratuito)

---

## 🚀 Despliegue Rápido

### Para desplegar en internet:

```bash
# 1. Compilar frontend
cd src && npm install && npm run build && cd ..

# 2. Crear repositorio GitHub
git init && git add . && git commit -m "Initial commit"
git remote add origin https://github.com/TU_USUARIO/muebleria-lopez.git
git push -u origin main

# 3. Desplegar en Railway.app
# → https://railway.app → "Create New Project" → "Deploy from GitHub"
# ¡Listo en 2-5 minutos!
```

**Ver documentación completa**: [DESPLIEGUE_RAPIDO.md](DESPLIEGUE_RAPIDO.md)

---

## 🏃 Ejecución Local

### Requisitos
- Python 3.11+
- Node.js 18+

### Instalación

```bash
# Backend
pip install -r requirements.txt

# Frontend
cd src
npm install
cd ..
```

### Iniciar en Desarrollo

**Terminal 1 (Backend)**:
```bash
python app_completa_backend.py
# → http://127.0.0.1:5000
```

**Terminal 2 (Frontend)**:
```bash
cd src
npm run dev
# → http://127.0.0.1:5173
```

### Compilar para Producción

```bash
cd src
npm run build
cd ..
# Genera carpeta dist/ con todo compilado
```

---

## 📊 Características

### Dashboard
- 📈 Gráficos de ventas históricas (Recharts)
- 💰 Métricas de ingresos totales, promedio, máximo
- 🛍️ Productos más vendidos
- 📊 Análisis de canales y zonas

### Procesamiento de Datos (Fase 3)
- 🧹 Limpieza automática de datasets CSV
- ✨ Normalización de columnas y valores
- 🔍 Detección y eliminación de duplicados
- 📅 Manejo automático de fechas

### Entrenamiento ML (Fase 4)
- 🤖 3 modelos: Linear Regression, Random Forest, Gradient Boosting
- 📊 Selección automática del mejor modelo (por R²)
- 💾 Persistencia de modelos y escalers
- 📈 Métricas: R², RMSE, MAE

### Predicción
- 🔮 Predicción de ingresos del próximo mes
- 📈 Análisis de tendencias históricas
- 🚨 Alertas y análisis basado en disponibilidad de datos
- 🎯 Precisión ajustada a características del dataset

---

## 📁 Estructura del Proyecto

```
├── app_completa_backend.py      # API Flask (Fase 3+4)
├── src/
│   ├── App.jsx                  # Componente principal React
│   ├── services/
│   │   └── mlApi.js            # Cliente API
│   ├── vite.config.js          # Config Vite
│   ├── package.json            # Dependencias Node
│   └── dist/                   # Frontend compilado
├── salidas_fase4_empresa/
│   ├── modelo_final.pkl        # Mejor modelo entrenado
│   ├── scaler.pkl              # StandardScaler
│   └── label_encoders.pkl      # LabelEncoders
├── requirements.txt            # Dependencias Python
├── Procfile                    # Config Railway/Heroku
├── runtime.txt                 # Versión Python
└── build.sh                    # Script de compilación
```

---

## 🔑 Variables de Entorno

```bash
# En .env o en Railway
ENVIRONMENT=production  # o development
FLASK_ENV=production
PORT=8000              # Railway lo asigna automáticamente
```

---

## 📚 Archivos de Documentación

- **[GUIA_DESPLIEGUE.md](GUIA_DESPLIEGUE.md)** - Guía completa con 3 opciones de hosting
- **[DESPLIEGUE_RAPIDO.md](DESPLIEGUE_RAPIDO.md)** - Pasos rápidos para Railway
- **[CRISP_DM_Fase1_MubleriaLopez_v2.md](CRISP_DM_Fase1_MubleriaLopez_v2.md)** - Fase 1: Comprensión del negocio
- **[CRISP_DM_Fase2_MubleriaLopez_v2.md](CRISP_DM_Fase2_MubleriaLopez_v2.md)** - Fase 2: Análisis exploratorio
- **[CRISP_DM_Fase4_modelado.py](CRISP_DM_Fase4_modelado.py)** - Fase 4: Modelado

---

## 🧪 Testing

### Endpoint Health
```bash
curl http://localhost:5000/api/health
```

### Procesar Dataset
```bash
curl -X POST -F "file=@dataset.csv" http://localhost:5000/api/procesar-dataset
```

### Predicción
```bash
curl -X POST -H "Content-Type: application/json" \
  -d '{"records":[...]}' \
  http://localhost:5000/api/predict
```

---

## 🐛 Troubleshooting

### Error: "ModuleNotFoundError: No module named 'flask'"
```bash
pip install -r requirements.txt
```

### Error: "npm: command not found"
```bash
# Instalar Node.js desde https://nodejs.org
```

### Frontend no se ve en despliegue
```bash
# Asegúrate de compilar primero:
cd src && npm run build && cd ..
git add dist/ && git commit -m "Build frontend" && git push
```

### Modelos no persisten en Railway
```
Normal en plan gratuito. Solución: Cargar dataset después de desplegar
O usar base de datos PostgreSQL (incluida en Railway)
```

---

## 📝 Licencia

Proyecto académico - Mueblería López

---

## 👨‍💻 Desarrollo

Para contribuciones o mejoras:

1. Crear rama: `git checkout -b feature/nueva-feature`
2. Hacer cambios
3. Commit: `git commit -am 'Añadir feature'`
4. Push: `git push origin feature/nueva-feature`
5. Pull Request

---

## 📞 Soporte

- **Documentación CRISP-DM**: Ver archivos `.md` en raíz
- **Errores de ML**: Ver logs en `salidas_fase4_empresa/`
- **Errores de API**: Ver terminal del backend
- **Errores de Frontend**: Ver console.log en navegador (F12)
