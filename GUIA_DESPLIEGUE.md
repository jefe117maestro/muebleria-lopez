# 🚀 GUÍA DE DESPLIEGUE - Mueblería López

## Opciones de Hosting Gratuito

| Opción | Backend | Frontend | Costo | Recomendación |
|--------|---------|----------|-------|---------------|
| **Railway.app** ⭐ | ✅ Python/Flask | ✅ React | Gratuito ($5/mes) | **MEJOR OPCIÓN** |
| **Render.com** | ✅ Python | ✅ Node.js | Gratuito (limitado) | Buena alternativa |
| **Vercel** | ❌ No | ✅ React | Gratuito | Solo frontend |
| **Replit** | ✅ Python | ✅ Node.js | Gratuito | Más lento |

---

## 🎯 OPCIÓN 1: RAILWAY.APP (RECOMENDADO)

Railway es la mejor opción porque:
- ✅ Soporta Python + Node.js
- ✅ Despliegue desde GitHub simple
- ✅ Variables de entorno fáciles
- ✅ Base de datos incluida
- ✅ $5 USD/mes crédito gratuito (suficiente)

### Paso 1: Preparar el Proyecto

#### 1.1 Crear archivo `Procfile`
```
release: python -c "import os; os.makedirs('salidas_fase4_empresa', exist_ok=True); os.makedirs('uploads', exist_ok=True)"
web: gunicorn app_completa_backend:app --bind 0.0.0.0:$PORT
```

#### 1.2 Crear archivo `runtime.txt`
```
python-3.11.8
```

#### 1.3 Actualizar `requirements.txt`
Añade estas líneas al final:
```
gunicorn==21.2.0
python-dotenv==1.0.0
```

#### 1.4 Crear archivo `.gitignore`
```
__pycache__/
*.pyc
.venv/
venv/
node_modules/
dist/
.env
*.pkl
uploads/*
salidas_*/*
```

#### 1.5 Crear archivo `build.sh` (importante para Railway)
```bash
#!/bin/bash

# Instalar dependencias Python
pip install -r requirements.txt

# Instalar y compilar Frontend
cd src && npm install && npm run build

# Volver al directorio raíz
cd ..
```

#### 1.6 Actualizar backend para servir frontend

En `app_completa_backend.py`, añade esto al final (antes de `if __name__ == '__main__':`):

```python
# ============================================================
# SERVIR FRONTEND EN PRODUCCIÓN
# ============================================================
import os

@app.route('/')
def serve_index():
    """Servir index.html del frontend compilado"""
    dist_path = BASE_DIR / 'dist' / 'index.html'
    if dist_path.exists():
        with open(dist_path, 'r') as f:
            return f.read()
    return jsonify({'error': 'Frontend no compilado'}), 404

@app.route('/<path:path>')
def serve_static(path):
    """Servir archivos estáticos del frontend"""
    dist_path = BASE_DIR / 'dist' / path
    if dist_path.exists() and dist_path.is_file():
        return app.send_static_file(path)
    
    # Si no existe el archivo, servir index.html (para rutas React)
    index_path = BASE_DIR / 'dist' / 'index.html'
    if index_path.exists():
        with open(index_path, 'r') as f:
            return f.read()
    return 'Not found', 404

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)
```

### Paso 2: Subir a GitHub

```bash
# 1. Inicializar repositorio
git init
git add .
git commit -m "Initial commit - Muebleria Lopez"

# 2. Crear repositorio en GitHub (https://github.com/new)
# 3. Subir código
git remote add origin https://github.com/TU_USUARIO/muebleria-lopez.git
git branch -M main
git push -u origin main
```

### Paso 3: Desplegar en Railway

1. Ir a https://railway.app
2. Hacer clic en **"Create New Project"**
3. Seleccionar **"Deploy from GitHub"**
4. Conectar tu cuenta de GitHub
5. Seleccionar repositorio `muebleria-lopez`
6. Railway detectará automáticamente que es Python
7. Ir a **"Variables"** y añadir:
   ```
   FLASK_ENV=production
   ```
8. Esperar a que se despliegue (2-5 minutos)
9. Tu URL pública aparecerá en **"Deployments"** → **"Domains"**

---

## 🎯 OPCIÓN 2: RENDER.COM

Alternativa si prefieres Render:

### Paso 1: Preparar Proyecto

#### 1.1 Crear `build.sh`
```bash
#!/bin/bash
pip install -r requirements.txt

# Compilar frontend
cd src
npm install
npm run build
cd ..
```

#### 1.2 Crear `render.yaml`
```yaml
services:
  - type: web
    name: muebleria-lopez-api
    env: python
    plan: free
    buildCommand: ./build.sh
    startCommand: gunicorn app_completa_backend:app
    envVars:
      - key: PYTHON_VERSION
        value: 3.11.8
```

### Paso 2: Desplegar

1. Ir a https://render.com
2. Hacer clic en **"New +"** → **"Web Service"**
3. Conectar GitHub
4. Seleccionar repositorio
5. Configurar:
   - **Name**: muebleria-lopez
   - **Runtime**: Python 3.11
   - **Build Command**: `pip install -r requirements.txt && npm install && npm run build`
   - **Start Command**: `gunicorn app_completa_backend:app`
6. Hacer clic en **"Create Web Service"**

---

## 🎯 OPCIÓN 3: VERCEL (SOLO FRONTEND)

Si usas Vercel para frontend, necesitas un backend separado:

### Frontend en Vercel

1. Ir a https://vercel.com
2. Importar repositorio GitHub
3. Configurar:
   - Framework: Vite
   - Output: dist
   - Environment variable:
     ```
     VITE_API_URL=https://tu-backend-railway.up.railway.app
     ```

### Backend en Railway (simultáneamente)

Seguir pasos de Railway.app arriba.

---

## 📋 CHECKLIST FINAL

### Archivos Necesarios
- [ ] `Procfile` (para Railway/Heroku)
- [ ] `runtime.txt` (Python version)
- [ ] `requirements.txt` actualizado con gunicorn
- [ ] `build.sh` (script de compilación)
- [ ] `app_completa_backend.py` servir frontend estático
- [ ] `.gitignore` configurado
- [ ] `src/vite.config.js` con base URL correcta

### Configuración Backend

En `app_completa_backend.py`, asegúrate de tener:

```python
# Variables de entorno
import os
ENVIRONMENT = os.getenv('ENVIRONMENT', 'development')
DEBUG = ENVIRONMENT == 'development'
PORT = int(os.getenv('PORT', 5000))

# Al final del archivo
if __name__ == '__main__':
    app.run(host='0.0.0.0', port=PORT, debug=DEBUG)
```

### Configuración Frontend

En `src/vite.config.js`:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  }
})
```

---

## 🔗 URLs Después del Despliegue

Después de desplegar en Railway:
- **Backend API**: `https://tu-proyecto-railway.up.railway.app/api`
- **Frontend**: `https://tu-proyecto-railway.up.railway.app/`
- **Upload**: `https://tu-proyecto-railway.up.railway.app/api/upload`
- **Predicción**: `https://tu-proyecto-railway.up.railway.app/api/predict`

---

## ⚠️ Consideraciones Importantes

### 1. Almacenamiento de Modelos

Los archivos `.pkl` se guardan en `salidas_fase4_empresa/`. En hosting:
- ✅ Se crean automáticamente cuando se sube un dataset
- ⚠️ NO persisten entre reinicios en plan gratuito
- 💡 Solución: Cargar dataset una vez al desplegar

### 2. Límites de Hosting Gratuito

| Recurso | Límite |
|---------|--------|
| Memoria | 512 MB (Railway) |
| CPU | Compartida |
| Almacenamiento | 100 GB (Railway) |
| Requests | Ilimitados |
| Tiempo inactividad | Se pausa en 15 min inactividad |

### 3. Base de Datos

Actualmente usas archivos CSV. Para escalabilidad:
- 💾 Opción actual: Archivos CSV (funciona bien)
- 🔄 Mejor opción: PostgreSQL (incluido en Railway)

---

## 🚨 Troubleshooting

### Error: "Frontend no encontrado"
```
Solución: Asegúrate de ejecutar npm run build antes de desplegar
```

### Error: "Módulos de Python no encontrados"
```
Solución: Actualizar requirements.txt con todas las dependencias
pip freeze > requirements.txt
```

### Error: "Puerto 5000 no disponible"
```
Solución: Railway asigna automáticamente $PORT, no codifiques puerto
```

### Error: "CORS bloqueado"
```
Solución: Verificar que CORS está configurado en backend:
CORS(app, resources={r"/api/*": {"origins": "*"}})
```

---

## 📞 Soporte

- **Railway**: https://docs.railway.app
- **Render**: https://render.com/docs
- **Vercel**: https://vercel.com/docs
