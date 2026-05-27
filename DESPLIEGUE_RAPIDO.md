# 🚀 DESPLIEGUE RÁPIDO EN RAILWAY - Mueblería López

## ⚡ Opción Más Rápida (5 minutos)

### Paso 1: Preparar el Proyecto Local

```bash
# 1.1 - Asegúrate de tener todos los archivos creados:
# ✅ Procfile
# ✅ runtime.txt  
# ✅ requirements.txt (actualizado con gunicorn)
# ✅ build.sh
# ✅ .gitignore
# ✅ app_completa_backend.py (con rutas de frontend)

# 1.2 - Compilar el frontend
cd src
npm install
npm run build
cd ..

# 1.3 - Verificar que existe dist/
ls dist/index.html
```

### Paso 2: Crear Repositorio GitHub

```bash
# 2.1 - Inicializar repo local
git init
git add .
git commit -m "Setup deployment"

# 2.2 - Crear repo en GitHub
# → Ir a https://github.com/new
# → Crear "muebleria-lopez"
# → Copiar el comando y ejecutar:
git remote add origin https://github.com/TU_USUARIO/muebleria-lopez.git
git branch -M main
git push -u origin main
```

### Paso 3: Desplegar en Railway (¡Solo 3 clics!)

1. Ir a https://railway.app
2. Hacer clic en **"Create New Project"** → **"Deploy from GitHub"**
3. Conectar GitHub y seleccionar `muebleria-lopez`
4. ¡Listo! Railway hace todo automáticamente (2-5 minutos)

### Paso 4: Obtener URL Pública

Una vez desplegado:
- Ir a **"Deployments"** 
- Buscar **"Domains"** 
- Copiar la URL (ej: `https://muebleria-lopez-prod.up.railway.app`)

---

## 🔑 Variables de Entorno en Railway

En el panel de Railway, ir a **"Variables"** y añadir:

```
ENVIRONMENT=production
FLASK_ENV=production
```

---

## ✅ Validar que el Despliegue Funciona

```bash
# Reemplaza con tu URL de Railway
curl https://tu-url-railway.up.railway.app/api/health

# Deberías ver:
# {"status":"ok","timestamp":"2026-05-27T..."}
```

---

## 🎯 Primera Prueba Después de Desplegar

1. Abrir: `https://tu-url-railway.up.railway.app`
2. Deberías ver el dashboard de Mueblería López
3. Ir a **"Cargar Dataset"**
4. Subir `dataset_muebleria_lopez_crudo.csv`
5. Hacer clic en **"Procesar con Backend"**
6. ¡Debe funcionar igual que en local!

---

## 🐛 Troubleshooting

### ❌ Error: "Frontend no encontrado"
```bash
# Solución: Compilar frontend antes de desplegar
cd src
npm run build
cd ..
git add dist/
git commit -m "Add compiled frontend"
git push
```

### ❌ Error: "Module not found: gunicorn"
```bash
# Solución: requirements.txt tiene gunicorn
# Si no está, añadirlo y hacer push:
pip freeze > requirements.txt
# Verificar que tiene: gunicorn==21.2.0
git add requirements.txt
git commit -m "Add gunicorn"
git push
```

### ❌ Error: "502 Bad Gateway"
```
Esperar 2-3 minutos a que el contenedor esté listo
O en Railway: "Deploy" → "View Logs" para ver errores
```

### ❌ No puedo conectar desde el frontend
```
Solución en src/services/mlApi.js:
Asegúrate que baseUrl usa https:// (no http)
const baseUrl = 'https://tu-url-railway.up.railway.app'
```

---

## 📱 URL Final

Una vez que todo está funcionando:

**Frontend**: `https://tu-url-railway.up.railway.app`

**API**: `https://tu-url-railway.up.railway.app/api/procesar-dataset`

---

## 💡 Datos Persistentes

⚠️ Los archivos `.pkl` (modelos) y datasets se pierden cuando Railway reinicia.

**Solución**: 
- Cargar el dataset una vez después de desplegar
- O guardar modelos en base de datos (ver GUIA_DESPLIEGUE.md)

---

## 📞 Ayuda

- **Railway Docs**: https://docs.railway.app
- **Errores en logs**: Panel Railway → "Deployments" → "View Logs"
- **Pruebas rápidas**: `curl https://tu-url/api/health`
