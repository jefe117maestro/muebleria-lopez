# ⚡ COMANDOS COPY-PASTE PARA DESPLEGAR

Copia y pega estos comandos en tu terminal. Funciona en Windows (Git Bash) y Mac/Linux.

---

## 🔴 FASE 1: Compilar Frontend Localmente

```bash
cd src
npm install
npm run build
cd ..
```

**Resultado**: Se crea carpeta `dist/` con el frontend compilado

---

## 🟡 FASE 2: Preparar Git

```bash
git init
git add .
git commit -m "Initial commit - Muebleria Lopez ML"
```

---

## 🟢 FASE 3: Crear Repositorio GitHub

1. Ir a https://github.com/new
2. Crear repositorio:
   - Name: `muebleria-lopez`
   - Visibility: Public
3. Copiar el comando que aparece y ejecutar:

```bash
git remote add origin https://github.com/TU_USUARIO/muebleria-lopez.git
git branch -M main
git push -u origin main
```

⚠️ Cambia `TU_USUARIO` por tu usuario real de GitHub

---

## 🔵 FASE 4: Desplegar en Railway

### Opción A: Vía Web (Recomendado)

1. Ir a https://railway.app
2. Login con GitHub
3. Click en **"Create New Project"**
4. Seleccionar **"Deploy from GitHub"**
5. Seleccionar repositorio `muebleria-lopez`
6. ¡Listo! Esperar 2-5 minutos

### Opción B: Vía CLI (Alternativo)

```bash
# Instalar CLI de Railway
npm install -g @railway/cli

# Autenticarse
railway login

# Desplegar
railway up
```

---

## 🟣 FASE 5: Obtener URL Pública

En panel Railway:
- Click en tu proyecto
- Ir a "Deployments"
- Buscar "Domains"
- Copiar URL (ej: `https://muebleria-lopez-prod.up.railway.app`)

---

## ✅ VALIDACIÓN FINAL

```bash
# Test 1: ¿Está vivo?
curl https://TU-URL-RAILWAY.up.railway.app/api/health

# Test 2: ¿Ve el frontend?
# Abre en navegador: https://TU-URL-RAILWAY.up.railway.app

# Test 3: ¿Funciona API?
curl https://TU-URL-RAILWAY.up.railway.app/api/info-modelo
```

---

## 🔄 ACTUALIZAR LA APP (Después de cambios)

```bash
# 1. Hacer cambios locales

# 2. Si hay cambios en src/:
cd src && npm run build && cd ..

# 3. Hacer commit
git add .
git commit -m "Descripción del cambio"

# 4. Hacer push
git push origin main

# 5. Railway redeploya automáticamente (2-5 min)
```

---

## 🐛 Ver Logs de Errores

En terminal:

```bash
# Si usas CLI de Railway
railway logs

# O en web: Panel Railway → Deployments → View Logs
```

---

## 🚨 TROUBLESHOOTING Rápido

### ❌ "npm: command not found"
```bash
# Descargar Node.js: https://nodejs.org
# Después reiniciar terminal
```

### ❌ "git: command not found"
```bash
# Descargar Git: https://git-scm.com
# Después reiniciar terminal
```

### ❌ "Build failed in Railway"
```bash
# Ver el error completo:
# Railway → Deployments → View Logs
# Buscar línea con "error"
```

### ❌ "502 Bad Gateway"
```bash
# Esperar 2-3 minutos
# Railway está compilando, es normal
```

---

## 📞 Test de Endpoints

```bash
# Health check
curl https://TU-URL/api/health

# Info del modelo
curl https://TU-URL/api/info-modelo

# Hacer predicción (POST)
curl -X POST https://TU-URL/api/predict \
  -H "Content-Type: application/json" \
  -d '{"records":[{"precio_cop":1000000}]}'
```

---

## 🎯 Resumen en 6 comandos

```bash
# 1. Compilar
cd src && npm install && npm run build && cd ..

# 2. Init Git
git init && git add . && git commit -m "Initial"

# 3. Push a GitHub
git remote add origin https://github.com/TU_USUARIO/muebleria-lopez.git
git branch -M main && git push -u origin main

# 4-6. Railway
# → Web: https://railway.app
# → "Create New Project" → "Deploy from GitHub"
# ¡LISTO!
```

---

## 💾 Variables de Entorno (Opcional)

En Railway, ir a "Variables" y añadir:

```
ENVIRONMENT=production
FLASK_ENV=production
```

---

## 🔐 Conectar Dominio Personalizado (Avanzado)

Si tienes dominio propio:

1. Comprar dominio en Namecheap, GoDaddy, etc. (~$12/año)
2. En Railway:
   - Proyecto → Settings → Domains
   - Click en "Add Domain"
   - Seguir instrucciones para CNAME
3. HTTPS automático (Railway lo configura)

---

## 📈 Monitoreo

```bash
# Ver logs en tiempo real
railway logs --follow

# Ver estado del deployment
railway status
```

---

## 🗑️ Limpiar (si algo sale mal)

```bash
# Borrar repositorio local
rm -rf .git
git init

# O: Eliminar proyecto en Railway
# Panel Railway → Settings → Danger Zone → Delete
```

---

## 🎊 ¡FELICIDADES!

Tu app está en internet:
```
🌐 https://muebleria-lopez-XXXX.up.railway.app
📱 Accesible desde cualquier dispositivo
🔄 Autoupdates con cada git push
```

**¿Dudas?** Ver `DESPLIEGUE_VISUAL.md` o contactar soporte Railway: https://railway.app/support
