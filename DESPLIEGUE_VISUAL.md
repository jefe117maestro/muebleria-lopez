# 🎯 GUÍA VISUAL DE DESPLIEGUE - Railway.app

## ¡Lo más fácil posible en 6 pasos!

---

## PASO 1️⃣: Verificar que tienes TODO

```
✅ Procfile                      ← Creado ✓
✅ runtime.txt                   ← Creado ✓
✅ requirements.txt (actualizado) ← Actualizado ✓
✅ build.sh                      ← Creado ✓
✅ .gitignore                    ← Creado ✓
✅ app_completa_backend.py (con frontend) ← Actualizado ✓
✅ vite.config.js (con salida correcta)   ← Actualizado ✓
```

**Verifica que existan todos estos archivos en la raíz del proyecto.**

---

## PASO 2️⃣: Compilar el Frontend Localmente

En tu terminal:

```bash
cd src
npm install
npm run build
cd ..
```

**Resultado esperado**: Carpeta `dist/` creada con archivos compilados

```
dist/
├── index.html
├── assets/
│   ├── index-XXXXXX.js
│   ├── index-XXXXXX.css
│   └── ...
```

---

## PASO 3️⃣: Inicializar Repositorio Git

```bash
# En la carpeta raíz del proyecto
git init
git add .
git commit -m "Initial commit - Muebleria Lopez ML"
```

---

## PASO 4️⃣: Crear Repositorio en GitHub

1. Ir a https://github.com/new
2. Crear nuevo repositorio:
   - **Name**: `muebleria-lopez`
   - **Visibility**: Public (Railway lo necesita)
   - NO inicializar con README/gitignore (ya los tenemos)
3. Hacer clic en **"Create repository"**

4. Conectar tu repositorio local:

```bash
git remote add origin https://github.com/TU_USUARIO/muebleria-lopez.git
git branch -M main
git push -u origin main
```

**✅ Tu código está ahora en GitHub**

---

## PASO 5️⃣: Desplegar en Railway (¡3 clics!)

### 5.1 - Ir a Railway.app

https://railway.app

### 5.2 - Crear Nuevo Proyecto

Hacer clic en **"Create New Project"** (esquina superior izquierda)

### 5.3 - Seleccionar GitHub

```
┌─────────────────────────────────┐
│ Select Provider                 │
├─────────────────────────────────┤
│ Deploy from GitHub  ← CLICK HERE│
│ Deploy from Template            │
│ Empty Project                   │
│ Container Image                 │
└─────────────────────────────────┘
```

### 5.4 - Conectar GitHub

- Se abrirá ventana para conectar tu cuenta GitHub
- Autorizar el acceso
- Seleccionar repositorio `muebleria-lopez`

### 5.5 - Listo! 

Railway detectará automáticamente:
- ✅ Es un proyecto Python (por `runtime.txt`)
- ✅ Usa Flask (por `app_completa_backend.py`)
- ✅ Necesita build (por `Procfile`)

**Estado**: "Deploying..." (2-5 minutos)

---

## PASO 6️⃣: Obtener tu URL Pública

Una vez que dice ✅ **"Success"**:

1. En el panel, buscar **"Service"** → Click
2. Ir a la pestaña **"Deployments"**
3. Ver **"Domains"** - allí está tu URL pública

```
🌐 Ejemplo: https://muebleria-lopez-prod.up.railway.app
```

---

## ✅ VALIDAR QUE FUNCIONA

### Test 1: ¿Está vivo el servidor?

```bash
curl https://TU-URL.up.railway.app/api/health
```

**Respuesta esperada:**
```json
{"status":"ok","timestamp":"2026-05-27T..."}
```

### Test 2: ¿Se ve el frontend?

Abre en navegador:
```
https://TU-URL.up.railway.app
```

Deberías ver el dashboard de Mueblería López

### Test 3: ¿Funciona cargar dataset?

1. Ir a **"Cargar Dataset"**
2. Subir `dataset_muebleria_lopez_crudo.csv`
3. Hacer clic en **"Procesar con Backend"**
4. **Debe funcionar igual que en local** ✅

---

## 🔧 Configurar Variables de Entorno (Opcional)

Si necesitas variables personalizadas:

1. En panel Railway: **"Variables"** 
2. Añadir:
   ```
   ENVIRONMENT=production
   ```
3. Guardar

---

## 📋 Checklist Final

- [ ] Crear `Procfile`, `runtime.txt`, `build.sh`, `.gitignore`
- [ ] Actualizar `requirements.txt` con gunicorn
- [ ] Modificar `app_completa_backend.py` para servir frontend
- [ ] Compilar frontend: `npm run build`
- [ ] Crear repositorio GitHub
- [ ] Hacer push del código
- [ ] Desplegar en Railway.app
- [ ] Validar con `curl /api/health`
- [ ] Abrir URL en navegador
- [ ] Probar carga de dataset

---

## 🚨 Problemas Comunes

### ❌ Error: "Build failed"
**Solución**: Ver logs en Railway → "View Logs"
Probable causa: `npm run build` falló. Verifica en local.

### ❌ Error: "502 Bad Gateway"
**Solución**: Esperar 2-3 minutos. El contenedor se está iniciando.

### ❌ No puedo ver el frontend
**Solución**: 
- Verificar que `dist/` existe localmente
- Hacer git push de la carpeta `dist/`
- Esperar a que Railway redeploy automáticamente

### ❌ Frontend abre pero los botones no funcionan
**Solución**: Abrir DevTools (F12) → Console
Ver si hay error de CORS. Verificar que backend está en Railway.

### ❌ "¿Y mis datos se pierden al reiniciar?"
**Respuesta**: Sí, los `.pkl` (modelos) se pierden en plan gratuito.
**Solución**: Cargar dataset una vez después de desplegar. O usar PostgreSQL (incluida en Railway).

---

## 🎉 ¡LISTO!

Tu aplicación está en **internet y accesible desde cualquier lugar:**

```
🌐 https://tu-url-railway.up.railway.app
📱 Compartir con clientes, amigos, presentaciones
📊 Datos reales, predicciones en tiempo real
🔄 Mismo código que en local, pero en la nube
```

---

## 💡 Próximos Pasos

### Para mejorar:
1. Comprar dominio personalizado (~$12/año en Namecheap)
2. Conectarlo a Railway (CNAME)
3. Usar HTTPS automático (Railway lo da gratis)

### Para escalar:
1. Usar PostgreSQL en lugar de archivos CSV
2. Guardar modelos entrenados en base de datos
3. Implementar autenticación de usuarios
4. Añadir más modelos ML

---

## 📞 ¿Dudas?

- **Railway Docs**: https://docs.railway.app
- **Ver logs**: Panel Railway → Deployments → View Logs
- **GitHub Help**: https://docs.github.com
