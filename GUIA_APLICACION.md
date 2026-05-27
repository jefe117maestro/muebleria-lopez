# 🛋️ Mueblería López - Predictor Inteligente de Precios

## 📋 ¿Qué es esto?

Una **aplicación web completa** que te permite:
1. ✅ Subir un archivo CSV con tus datos de productos (vendidos y no vendidos)
2. ✅ Automáticamente limpia y procesa los datos
3. ✅ Entrena 3 modelos de Machine Learning
4. ✅ Te muestra cuál es el MEJOR modelo y sus métricas
5. ✅ Te permite hacer PREDICCIONES de precios con nuevos productos

**Sin necesidad de saber programación ni matemáticas complicadas** 🚀

---

## 🚀 ¿CÓMO USAR LA APLICACIÓN?

### **PASO 1: Iniciar el Backend (API)**

Abre una terminal en la carpeta del proyecto y ejecuta:

```bash
pip install -r requirements.txt
python app_completa_backend.py
```

Deberías ver:
```
* Running on http://0.0.0.0:5000
```

**✅ El servidor está listo** (déjalo corriendo en esa terminal)

### **PASO 2: Iniciar el Frontend (Interfaz)**

Abre **OTRA TERMINAL** en la misma carpeta y ejecuta:

```bash
npm install
npm run dev
```

Deberías ver:
```
> vite
  ➜  Local:   http://localhost:5173/
```

Abre tu navegador en: **http://localhost:5173/**

---

## 📊 PASO A PASO EN LA APLICACIÓN

### **1️⃣ SUBIR DATASET**

![Screenshot Upload]

- Haz clic en el área de carga
- Selecciona tu archivo CSV con los datos crudos
- Haz clic en "**Procesar Dataset**"

**El archivo debe tener estas columnas:**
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
- `vendido` (con valores: "Si" o "No")

### **2️⃣ VER RESULTADOS**

La aplicación automáticamente:

1. **FASE 3 - Limpieza:**
   - Filtra solo productos que fueron vendidos
   - Elimina datos incompletos
   - Normaliza la información
   - ✅ Muestra cuántos registros quedaron

2. **FASE 4 - Entrenamiento:**
   - Entrena 3 modelos diferentes:
     - Linear Regression
     - Random Forest
     - Gradient Boosting
   - Muestra el **MEJOR MODELO** (el que mejor predice)
   - Muestra las métricas:
     - **R²**: Qué tan bien explica el precio (0 a 1, entre más alto mejor)
     - **RMSE**: Error promedio en pesos (entre más bajo mejor)
     - **MAE**: Error absoluto medio (entre más bajo mejor)

### **3️⃣ HACER PREDICCIONES**

Haz clic en "**Siguiente: Hacer Predicciones**"

Completa los datos del producto que quieres predecir:
- 📦 Costo del producto
- 📅 Días de entrega (1 a 30)
- 🪑 Tipo de mueble (Sofa, Mesa, Silla, etc)
- 🎨 Estilo (Funcional, Moderno, Clásico, Rústico)
- 🌞 Temporada (Primavera, Verano, Otoño, Invierno)
- 🏪 Canal de venta (Tienda física o En línea)
- 📍 Zona del cliente (Urbana, Suburbana, Rural)
- 📝 Modelo específico del producto

Haz clic en "**Predecir Precio**"

**¡Listo!** Te mostrará el precio predicho 💰

---

## 📁 ESTRUCTURA DE ARCHIVOS

```
proyecto/
├── app_completa_backend.py      # Servidor API (FASE 3 + FASE 4)
├── src/
│   ├── AppPipeline.jsx          # Componente React principal
│   ├── AppPipeline.css          # Estilos
│   ├── main.jsx
│   └── index.css
├── package.json                 # Dependencias frontend
├── requirements.txt             # Dependencias Python
├── vite.config.js              # Configuración Vite
├── uploads/                     # Archivos CSV subidos
└── salidas_fase3_empresa/       # Datos limpios
    └── dataset_limpio_empresa.csv
```

---

## ⚙️ REQUISITOS TÉCNICOS

**Python:**
- Python 3.8+
- Flask
- scikit-learn
- pandas
- joblib

**Frontend:**
- Node.js 14+
- React
- npm

---

## 🆘 SOLUCIÓN DE PROBLEMAS

### **Error: "No file provided"**
- Asegúrate de seleccionar un archivo CSV antes de hacer clic en "Procesar"

### **Error: "Only CSV files allowed"**
- El archivo debe ser formato CSV, no Excel (.xlsx)

### **Error: "Connection refused"**
- Verifica que el backend esté corriendo en terminal (puerto 5000)
- Verifica que el frontend está corriendo (puerto 5173)

### **El modelo dice "Model not trained yet"**
- Primero debes subir y procesar un dataset completo
- Espera a que termine el proceso (puedes ver la barra de progreso)

### **Las predicciones no funcionan**
- Verifica que hayas completado TODOS los campos del formulario
- Los valores deben ser válidos (números para números, valores válidos para selects)

---

## 🧮 ¿Qué SIGNIFICA cada métrica?

### **R² (R-squared / Coeficiente de Determinación)**
- **Rango:** 0 a 1
- **Significado:** Qué porcentaje de la variación de precios explica el modelo
- **Ejemplo:** R² = 0.85 significa que el modelo explica el 85% de las variaciones
- **Interpretación:** Más alto = mejor

### **RMSE (Root Mean Squared Error)**
- **Unidad:** Pesos (COP)
- **Significado:** Error promedio al predecir
- **Ejemplo:** RMSE = $100,000 significa que en promedio, la predicción está $100,000 pesos off
- **Interpretación:** Más bajo = mejor

### **MAE (Mean Absolute Error)**
- **Unidad:** Pesos (COP)
- **Significado:** Error absoluto promedio
- **Ejemplo:** MAE = $80,000 significa error promedio de $80,000
- **Interpretación:** Más bajo = mejor

---

## 🎯 ¿CUÁL ES EL MEJOR MODELO?

La aplicación **automáticamente selecciona el mejor** basado en el **R² más alto**.

Pero puedes ver en la comparación qué tan cercanos están:

- **Linear Regression:** Rápido pero menos flexible
- **Random Forest:** Muy bueno, resistente al overfitting
- **Gradient Boosting:** A menudo el más preciso pero más lento

---

## 📝 EJEMPLO DE DATASET CRUDO

Tu archivo CSV debe tener filas como esta:

```csv
fecha,id_producto,tipo_mueble,producto_modelo,modelo_estilo,precio_cop,costo_cop,dias_entrega,temporada,canal_venta,zona_cliente,vendido
2023-10-02,MBL-01783,Salas_Sofas,Sofa 2 puestos,Funcional,1030659,601423,6,Primavera,En_linea,Rural,Si
2023-10-02,MBL-01129,Salas_Sofas,Sofa reclinable,Funcional,870839,711509,,Invierno,Tienda_fisica,Urbana,No
2023-10-03,MBL-00413,Otros_Muebles,Mueble para TV,Funcional,1911093,1513085,9,Primavera,En_linea,Suburbana,Si
```

**Notas importantes:**
- ✅ Los productos "No vendidos" pueden tener `dias_entrega` vacío
- ✅ Todos deben tener precio y costo
- ✅ Las categorías deben existir en el sistema

---

## 🔒 PRIVACIDAD Y SEGURIDAD

- Los datos que subes se procesan **localmente** en tu máquina
- NO se envían a ningún servidor externo
- Los archivos se guardan en `uploads/` (puedes eliminarlos)
- El modelo se entrena con tus datos

---

## 📞 SOPORTE

Si tienes problemas:
1. Verifica que el backend está corriendo
2. Verifica que el frontend está corriendo
3. Revisa la consola de errores (F12 en el navegador)
4. Revisa la terminal del backend para ver los logs

---

## 🎉 ¡LISTO!

Ahora tienes un **sistema inteligente de predicción de precios** que cualquier persona sin conocimientos técnicos puede usar.

¡Que disfrutes! 🚀
