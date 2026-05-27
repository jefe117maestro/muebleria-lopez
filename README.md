# �️ Mueblería López - Sistema Inteligente de Predicción de Precios

## 🎯 ¿De Qué Trata Este Proyecto?

Una **aplicación web completa, fácil de usar**, para:
- ✅ Subir datasets crudos (CSV con vendidos/no vendidos)
- ✅ Limpieza automática (Fase 3)
- ✅ Entrenamiento automático (Fase 4)
- ✅ Hacer predicciones sin conocimientos técnicos
- ✅ Ver resultados claros y visuales

**TODO EN UNA INTERFAZ AMIGABLE** 🚀

---

## 🚀 INICIO RÁPIDO

### **Windows (Lo más fácil)**
```bash
INICIAR.bat
```

### **Linux/Mac**
```bash
chmod +x INICIAR.sh
./INICIAR.sh
```

Luego abre: **http://localhost:5173/**

---

## ✨ CARACTERÍSTICAS PRINCIPALES

1. **Upload de Dataset Crudo** - Sube tu CSV con vendidos/no vendidos
2. **Limpieza Automática** - Filtra, valida y prepara datos (Fase 3)
3. **Entrenamiento Automático** - Entrena 3 modelos ML (Fase 4)
4. **Mejor Modelo** - Selecciona automáticamente el mejor
5. **Predicciones Fáciles** - Interfaz sencilla para predecir precios
6. **Resultados Visuales** - Muestra R², RMSE, MAE, comparaciones

---

## 📚 DOCUMENTACIÓN

- **[GUIA_APLICACION.md](GUIA_APLICACION.md)** - Guía completa de uso paso a paso
- **[README_MODELOS.md](README.md)** - Detalles técnicos del proyecto

### 🗄️ Gestión de Datos:

- **SQLite Database**: `muebleria_lopez.db`
- **Tablas**: Predicciones, Entrenamientos, Configuración
- **Sincronización automática**: Cada predicción se guarda en la BD

---

## ⚡ Inicio Rápido (Sin Backend - 1 Minuto)

### ¿Quieres empezar AHORA sin complicaciones?

**Opción más fácil y rápida:**

```bash
npm install
npm run dev
```

✅ **¡Listo!** La aplicación se abrirá automáticamente en `http://localhost:5173`

#### Qué puedes hacer en modo rápido:
- 📁 Cargar archivos CSV con datos de ventas
- 📊 Ver gráficas y reportes
- 🎯 Hacer predicciones locales
- ⚙️ Gestionar configuraciones
- 💾 Guardar historial de análisis

**No necesitas instalar Python ni levantar un servidor backend.**

> **Nota**: Las predicciones serán locales y básicas. Si quieres usar modelos ML más avanzados, ve a la sección "Instalación Completa" abajo.

---

## 🚀 Instalación y Configuración

### Requisitos Previos

- **Node.js** (v16+)
- **Python** (v3.8+)
- **npm** (incluido con Node.js)

### Paso 1: Descargar las Dependencias del Frontend

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
npm install
```

Este comando descarga todas las librerías necesarias para la interfaz web (React, Tailwind CSS, Vite, etc.)

### Paso 2: Descargar las Dependencias de Python

```bash
pip install pandas numpy scikit-learn joblib
```

O si prefieres usar un archivo `requirements.txt`:

```bash
pip install -r requirements.txt
```

---

## 🎮 Cómo Usar el Proyecto

### **Opción A: Sin Backend de Machine Learning (Modo Local - RECOMENDADO)**

Este es el modo más fácil para empezar. La aplicación funciona completamente sin necesidad de un servidor de machine learning.

#### Paso 1: Inicia el servidor de desarrollo

```bash
npm run dev
```

La aplicación se abrirá automáticamente en `http://localhost:5173`

#### Paso 2: Usa la aplicación

1. Ve a **"Cargar Datos"**
2. Carga un archivo CSV con tus datos de ventas
3. Usa **"Predicción"** para estimar precios
4. Explora **"Reportes"** para ver gráficas y análisis

**⚠️ Nota**: Sin el backend de ML, las predicciones serán locales (más básicas pero funcionales).

---

### **Opción B: Con Backend de Machine Learning + Base de Datos (Modo API - RECOMENDADO PARA PRODUCCIÓN)**

Este modo usa un servidor Flask con SQLite para almacenar todas las predicciones y entrenamientos.

#### Paso 1: Instala las Dependencias de Python

```bash
pip install -r requirements.txt
```

O instálalas manualmente:
```bash
.venv\Scripts\pip install Flask Flask-CORS SQLAlchemy pandas joblib scikit-learn
```

#### Paso 2: Inicializa la Base de Datos SQLite

Ejecuta una sola vez:

```bash
.venv\Scripts\python init_db.py
```

**Resultado esperado:**
```
🔧 Inicializando base de datos SQLite...
Base de datos inicializada correctamente
✅ Configuración inicial agregada
📊 Agregando registro de entrenamiento inicial...
✅ Entrenamiento inicial registrado

✨ Base de datos lista para usar!
📁 Ubicación: muebleria_lopez.db
```

#### Paso 3: Prepara los Datos (Una sola vez)

Abre una terminal y ejecuta:

```bash
.venv\Scripts\python "Crisp dm fase3 mueblelopez.py"
```

**¿Qué hace?**
- Limpia el dataset
- Ejecuta feature engineering
- Divide datos en train/validation/test
- Guarda archivos en `salidas_fase3_empresa/`

#### Paso 4: Entrena los Modelos

```bash
.venv\Scripts\python CRISP_DM_Fase4_modelado.py
```

**¿Qué hace?**
- Lee los datos preparados
- Entrena los tres modelos (Ridge, Random Forest, Gradient Boosting)
- Selecciona el mejor modelo
- Guarda resultados en `salidas_fase4_empresa/`

#### Paso 5: Levanta el Servidor Backend con Flask (en otra terminal)

```bash
.venv\Scripts\python backend_fase4_api.py
```

**Resultado esperado:**
```
🔧 Inicializando base de datos SQLite...
Base de datos inicializada correctamente
 * Serving Flask app 'backend_fase4_api'
 * Running on http://127.0.0.1:8000
```

#### Paso 6: Levanta el Frontend Web (en otra terminal)

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

#### Paso 7: Haz Predicciones

1. Ve a **"Predicción"**
2. Carga registros de muebles
3. ¡La API hará predicciones precisas y las guardará en la BD!
4. Ve a **"Historial"** para ver todas las predicciones guardadas

---

## 🔌 Endpoints de la API (Backend)

### Base URL: `http://127.0.0.1:8000`

#### 1. **GET /health**
Verifica que el servidor está activo.

**Respuesta:**
```json
{
  "status": "ok",
  "model_path": "modelo_final.pkl",
  "features": ["feature1", "feature2", "..."]
}
```

---

#### 2. **POST /predict**
Realiza predicciones de precios basadas en características de muebles.

**Request:**
```json
{
  "records": [
    {
      "feature1": 100,
      "feature2": 200,
      "precio_cop": 50000
    }
  ]
}
```

**Respuesta:**
```json
{
  "source": "fase4_model",
  "generatedAt": "2026-05-02",
  "predicted": 45000,
  "growthPct": -10.5,
  "alerts": ["..."],
  "predictions": [
    {
      "index": 0,
      "predicted": 45000.25
    }
  ],
  "actual_total": 50000.0,
  "records_used": 1,
  "model": "GradientBoostingRegressor"
}
```

**Nota**: Automáticamente guarda la predicción en la BD SQLite.

---

#### 3. **GET /predicciones**
Obtiene el historial de predicciones.

**Query Parameters:**
- `limit` (opcional): Número máximo de registros (default: 100)

**Respuesta:**
```json
[
  {
    "id": 1,
    "fecha": "2026-05-02T10:30:45.123456",
    "valor_predicho": 45000.25,
    "valor_actual": 50000.0,
    "error": 5000.0
  },
  {
    "id": 2,
    "fecha": "2026-05-02T10:31:20.654321",
    "valor_predicho": 55000.75,
    "valor_actual": 60000.0,
    "error": 5000.0
  }
]
```

---

#### 4. **GET /predicciones/<id>**
Obtiene los detalles de una predicción específica.

**Parámetros:**
- `id` (path): ID de la predicción

**Respuesta:**
```json
{
  "id": 1,
  "fecha": "2026-05-02T10:30:45.123456",
  "valor_predicho": 45000.25,
  "valor_actual": 50000.0,
  "error": 5000.0,
  "datos_entrada": {
    "feature1": 100,
    "feature2": 200,
    "precio_cop": 50000
  }
}
```

---

#### 5. **POST /entrenamientos**
Registra un nuevo entrenamiento del modelo.

**Request:**
```json
{
  "version": "1.0",
  "accuracy": 0.92,
  "mse": 1500.5,
  "rmse": 38.7,
  "r2_score": 0.88,
  "cantidad_muestras": 500,
  "archivo_modelo": "modelo_final.pkl"
}
```

**Respuesta:**
```json
{
  "id": 1,
  "version": "1.0",
  "fecha": "2026-05-02T10:30:45.123456"
}
```

---

#### 6. **GET /entrenamientos**
Obtiene el historial de entrenamientos.

**Respuesta:**
```json
[
  {
    "id": 1,
    "version": "1.0",
    "fecha": "2026-05-02T10:30:45.123456",
    "accuracy": 0.92,
    "mse": 1500.5,
    "rmse": 38.7,
    "r2_score": 0.88,
    "cantidad_muestras": 500
  }
]
```

---

## 📁 Estructura del Proyecto

```
faase 3 crimd/
│
├── � BACKEND - SERVIDOR API
│   ├── backend_fase4_api.py (servidor Flask principal)
│   ├── models.py (modelos SQLAlchemy para BD)
│   ├── init_db.py (inicialización de BD)
│   ├── test_api.py (ejemplos de uso de endpoints)
│   ├── requirements.txt (dependencias Python)
│   └── muebleria_lopez.db (base de datos SQLite - se crea automáticamente)
│
├── 🐍 PREPARACIÓN Y MODELADO DE DATOS
│   ├── Crisp dm fase3 mueblelopez.py (preparación de datos)
│   ├── CRISP_DM_Fase4_modelado.py (entrenamiento de modelos)
│   └── fase3_generate_csv.py (generador de CSVs)
│
├── 📄 CONFIGURACIÓN Y DOCUMENTACIÓN
│   ├── README.md (este archivo)
│   ├── package.json (dependencias Node.js)
│   ├── vite.config.js (configuración Vite)
│   ├── postcss.config.js (configuración PostCSS)
│   ├── tailwind.config.js (configuración Tailwind CSS)
│   ├── CRISP_DM_Fase1_MubleriaLopez_v2.md (documentación Fase 1)
│   ├── CRISP_DM_Fase2_MubleriaLopez_v2.md (documentación Fase 2)
│   ├── IEEE830_SRS_MubleriaLopez_v2.md (especificación de requisitos)
│   └── DocumentoVision_MubleriaLopez_v2.md (documento de visión)
│
├── 📊 DATOS
│   ├── dataset_muebleria_lopez.csv (datos originales)
│   ├── diccionario_dataset_muebleria_lopez.csv (explicación de columnas)
│   │
│   ├── 📁 salidas_fase3_empresa/ (datos preparados)
│   │   ├── dataset_limpio_empresa.csv
│   │   ├── dataset_modelado_empresa.csv
│   │   ├── train_empresa.csv
│   │   ├── valid_empresa.csv
│   │   ├── test_empresa.csv
│   │   ├── X_train_empresa.csv, X_valid_empresa.csv, X_test_empresa.csv
│   │   ├── y_train_empresa.csv, y_valid_empresa.csv, y_test_empresa.csv
│   │   ├── feature_cols_fase3.json
│   │   ├── resumen_fase3.json
│   │   └── graficas/
│   │
│   ├── 📁 salidas_fase4_empresa/ (modelos y resultados)
│   │   ├── modelo_final.pkl (modelo entrenado)
│   │   ├── resultados_modelos.csv (métricas de modelos)
│   │   ├── feature_importance.csv (importancia de características)
│   │   ├── predicciones_test.csv (predicciones del set de prueba)
│   │   ├── resumen_fase4.json (resumen del modelado)
│   │   ├── graficas/ (gráficas de resultados)
│   │   └── fase4_hardcore/ (análisis adicionales)
│   │
│   └── 📁 charts/ (gráficas generadas)
│
├── 🎨 FRONTEND - INTERFAZ WEB
│   ├── index.html (página principal)
│   ├── 📁 src/
│   │   ├── main.jsx (punto de entrada React)
│   │   ├── App.jsx (componente principal)
│   │   ├── index.css (estilos globales)
│   │   └── 📁 services/
│   │       └── mlApi.js (cliente HTTP para el backend)
│   │
│   ├── 📁 dist/ (build compilado)
│   │   └── assets/ (archivos compilados)
│   │
│   └── 📁 node_modules/ (dependencias Node.js)
│
└── 📄 ESPECIFICACIONES Y HISTORIAS DE USUARIO
    ├── HistoriasUsuario_MubleriaLopez_v2.md
    └── CRISP_DM_Fase2_MubleriaLopez_v2_images/
```

---

## 🔧 Configuración Básica de Variables

En `src/App.jsx` puedes ajustar:

```javascript
const DEFAULT_SETTINGS = {
  system: {
    currency: "COP",           // Moneda
    language: "Espanol",       // Idioma
    lowStockThreshold: 5,      // Alerta de bajo stock
    useApiPrediction: true,    // Usar API (true) o local (false)
    apiBaseUrl: "http://127.0.0.1:8000", // URL de tu backend
    requestTimeoutMs: 15000,   // Timeout en ms
  }
};
```

---

## 📊 Datos de Ejemplo

El proyecto incluye **20 productos de ejemplo**:

| ID | Tipo de Mueble | Modelo | Estilo | Precio (COP) | Costo (COP) | Días Entrega |
|---|---|---|---|---|---|---|
| MBL-00001 | Otros_Muebles | Tocador | Funcional | 874,172 | 726,444 | 9 |
| MBL-00002 | Sillas | Silla plegable | Funcional | 1,911,286 | 1,540,135 | 6 |
| ... | ... | ... | ... | ... | ... | ... |

Puedes cargar archivos CSV con tus propios datos en la sección "Cargar Datos".

---

## 🐛 Resolución de Problemas

### ❌ "Error: No se puede conectar a la API"

**Solución**: Asegúrate de que:
1. El backend está ejecutándose en `http://127.0.0.1:8000`
2. En Configuración, `useApiPrediction` está activado
3. La URL es correcta

### ❌ "Error al cargar dataset"

**Solución**: Verifica que tu CSV tenga estas columnas:
- `id_producto`
- `tipo_mueble`
- `producto_modelo`
- `modelo_estilo`
- `precio_cop`
- `costo_cop`
- `dias_entrega`
- `temporada`
- `canal_venta`
- `zona_cliente`

### ❌ "Python no encontrado"

**Solución**: 
1. Descarga Python desde https://www.python.org
2. Durante la instalación, marca la opción: ✅ "Add Python to PATH"
3. Reinicia tu terminal

### ❌ "npm: comando no encontrado"

**Solución**: Descarga Node.js desde https://nodejs.org (incluye npm)

---

## 📚 Comandos Útiles

### Frontend

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo (recomendado)
npm run dev

# Compilar para producción
npm run build

# Vista previa de producción
npm run preview
```

### Backend (Machine Learning)

```bash
# Preparar los datos
python "Crisp dm fase3 mueblelopez.py"

# Entrenar modelos
python CRISP_DM_Fase4_modelado.py

# Lanzar servidor API
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

---

## 📖 Metodología CRISP-DM

Este proyecto implementa de manera práctica el ciclo CRISP-DM:

```
┌─────────────────────────────────────────────┐
│  FASE 1: Comprensión del Negocio          │
│  - Entender ventas de muebles              │
│  - Identificar factores que afectan precio │
└──────────────┬──────────────────────────────┘
               │
┌──────────────▼──────────────────────────────┐
│  FASE 2: Comprensión de Datos              │
│  - Explorar 2,500 registros                 │
│  - Identificar patrones                     │
└──────────────┬──────────────────────────────┘
               │
┌──────────────▼──────────────────────────────┐
│  FASE 3: Preparación de Datos              │
│  - Limpiar valores faltantes                │
│  - Feature engineering                      │
│  - Dividir en train/val/test                │
└──────────────┬──────────────────────────────┘
               │
┌──────────────▼──────────────────────────────┐
│  FASE 4: Modelado                           │
│  - Entrenar 3 modelos                       │
│  - Seleccionar el mejor                     │
│  - Generar predicciones                     │
└─────────────────────────────────────────────┘
```

---

## 🎓 Características Técnicas

### Frontend (React + Vite)
- ⚡ **Vite**: Bundler ultra-rápido
- 🎨 **Tailwind CSS**: Estilos modernos
- 📊 **Gráficas interactivas**: Visualización de datos
- 💾 **LocalStorage**: Persistencia de datos

### Backend (Python)
- 🔬 **Scikit-learn**: Machine learning
- 📊 **Pandas**: Manipulación de datos
- 📈 **NumPy**: Cálculos numéricos
- 🚀 **FastAPI**: API REST moderna

---

## 🆕 CAMBIOS REALIZADOS (Mayo 2, 2026)

### ✅ Implementación de Base de Datos SQLite

**Archivos Creados:**

1. **`models.py`** - Modelos de ORM con SQLAlchemy
   - Tabla `predicciones`: Almacena todas las predicciones realizadas
   - Tabla `entrenamientos`: Historial de entrenamientos del modelo
   - Tabla `configuracion`: Configuración del sistema
   - Funciones auxiliares para sesiones de BD

2. **`init_db.py`** - Script de inicialización
   - Crea automáticamente las tablas
   - Agrega configuración inicial
   - Registra primer entrenamiento

3. **`test_api.py`** - Suite de ejemplos
   - Prueba todos los endpoints
   - Ejemplos de cómo usar la API
   - Validación de respuestas

4. **`requirements.txt`** - Dependencias Python
   - Flask 2.3.3
   - SQLAlchemy 2.0.21
   - Flask-CORS 4.0.0
   - Pandas, joblib, scikit-learn

**Archivos Modificados:**

5. **`backend_fase4_api.py`** - Servidor Flask mejorado
   - ✅ Integración con SQLAlchemy
   - ✅ 4 nuevos endpoints para BD
   - ✅ Guardado automático de predicciones
   - ✅ Historial de entrenamientos
   - ✅ Inicialización automática de BD

### 🎯 Nuevos Endpoints Disponibles

| Endpoint | Método | Función | Estado |
|----------|--------|---------|--------|
| `/health` | GET | Verifica servidor | ✅ |
| `/predict` | POST | Realiza predicciones | ✅ |
| `/predicciones` | GET | Historial de predicciones | ✅ |
| `/predicciones/<id>` | GET | Detalle de predicción | ✅ |
| `/entrenamientos` | POST | Registra entrenamiento | ✅ |
| `/entrenamientos` | GET | Historial de entrenamientos | ✅ |

### 🗄️ Estructura de Base de Datos

**Tabla: predicciones**
```sql
CREATE TABLE predicciones (
  id INTEGER PRIMARY KEY,
  fecha_prediccion DATETIME DEFAULT CURRENT_TIMESTAMP,
  valor_predicho FLOAT NOT NULL,
  valor_actual FLOAT,
  error FLOAT,
  es_correcto BOOLEAN,
  datos_entrada STRING (JSON),
  modelo_version STRING
)
```

**Tabla: entrenamientos**
```sql
CREATE TABLE entrenamientos (
  id INTEGER PRIMARY KEY,
  fecha_entrenamiento DATETIME DEFAULT CURRENT_TIMESTAMP,
  version STRING NOT NULL,
  accuracy FLOAT NOT NULL,
  mse FLOAT NOT NULL,
  rmse FLOAT NOT NULL,
  r2_score FLOAT NOT NULL,
  cantidad_muestras INTEGER NOT NULL,
  archivo_modelo STRING
)
```

**Tabla: configuracion**
```sql
CREATE TABLE configuracion (
  id INTEGER PRIMARY KEY,
  clave STRING UNIQUE NOT NULL,
  valor STRING NOT NULL,
  fecha_actualizacion DATETIME
)
```

### 🔄 Características del Sistema

- **Persistencia**: Todas las predicciones se guardan automáticamente en SQLite
- **Historial**: Acceso completo al historial de predicciones y entrenamientos
- **Auditoría**: Timestamps de cada evento
- **Análisis**: Seguimiento de error en predicciones
- **Escalabilidad**: Fácil migración a PostgreSQL si es necesario

### 📦 Instalación de las Nuevas Características

```bash
# 1. Instalar dependencias
.venv\Scripts\pip install -r requirements.txt

# 2. Inicializar BD (primera vez)
.venv\Scripts\python init_db.py

# 3. Lanzar servidor
.venv\Scripts\python backend_fase4_api.py

# 4. En otra terminal, probar endpoints
.venv\Scripts\python test_api.py
```

---

## ✅ Checklist de Instalación

- [ ] Node.js instalado
- [ ] Python instalado
- [ ] `npm install` ejecutado
- [ ] Dependencias Python instaladas
- [ ] Frontend ejecutándose en `http://localhost:5173`
- [ ] (Opcional) Backend ejecutándose en `http://127.0.0.1:8000`
- [ ] Datos de ejemplo cargados

---

## 📞 Soporte

Para más información sobre:
- **Fases del proyecto**: Ver archivos `CRISP_DM_Fase*.md`
- **Datos**: Ver `diccionario_dataset_muebleria_lopez.csv`
- **IEEE 830**: Ver `IEEE830_SRS_MubleriaLopez_v2.md`

---

## 📝 Licencia

Proyecto desarrollado para Mueblería López - 2026

---

**¡Listo! El proyecto está completamente documentado. ¡A disfrutar! 🚀**
