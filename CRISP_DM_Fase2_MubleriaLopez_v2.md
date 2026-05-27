**CRISP-DM**

**FASE 2: COMPRENSIÓN DE LOS DATOS**

*Data Understanding — Análisis Exploratorio (EDA)*

**Sistema de Análisis y Predicción de Ventas**

*Mueblería López — Bucaramanga*

*Versión 2.0 | Marzo 2026 | Dataset de prueba: Furniture\_1.csv (público)*

**Introducción**

La Fase 2 de CRISP-DM — Comprensión de los Datos — tiene como propósito explorar, describir y evaluar la calidad del dataset disponible antes de proceder al modelado. En esta fase se responden tres preguntas fundamentales: ¿qué datos tenemos?, ¿qué tan buenos son esos datos?, y ¿qué patrones iniciales podemos identificar?

Para este proyecto se utiliza el dataset público Furniture\_1.csv como conjunto de datos de prueba. Los hallazgos de esta fase servirán como guía para la Fase 3 (Preparación de Datos) y para establecer los fundamentos del modelado predictivo.

**ℹ Recordatorio:** El dataset Furniture\_1.csv es público (internet) y se usa exclusivamente para pruebas y prototipado. No corresponde a datos reales de Mueblería López. El sistema funcionará de la misma forma cuando se carguen los datos reales de la empresa.

**1\. Recolección Inicial de Datos**

**1.1 Código — Carga e Inspección del Dataset**

Se importan las librerías necesarias, se configura el estilo de las gráficas y se carga el dataset para una inspección inicial.

**🐍 Python — Código**

**import** pandas **as** pd

**import** numpy **as** np

**import** matplotlib.pyplot **as** plt

**import** seaborn **as** sns

**import** warnings

warnings.filterwarnings('ignore')

*\# Configuración de estilo global*

plt.rcParams.update({

'font.family': 'DejaVu Sans',

'axes.spines.top': **False**,

'axes.spines.right': **False**,

'axes.grid': **True**,

'axes.grid.axis': 'y',

'grid.color': '#E2E8F0',

'figure.facecolor': '#F8FAFB',

'axes.facecolor': 'white',

})

*\# Carga del dataset*

df = pd.read\_csv('Furniture\_1.csv')

**print**('Forma del dataset:', df.shape) *\# (2500, 15)*

**print**(df.dtypes)

**print**(df.head())

*\# Separar variables por tipo*

num\_cols = \['price','cost','sales','profit\_margin','inventory',

'discount\_percentage','delivery\_days','revenue'\]

cat\_cols = \['category','material','color','location',

'season','store\_type','brand'\]

**1.2 Fuente y Formato del Dataset**

El dataset utilizado en esta fase fue obtenido de internet como conjunto de datos de dominio público orientado a ventas de muebles. Se presenta en formato CSV y puede ser cargado directamente en Python con la librería Pandas.

| **Característica** | **Detalle** |
| --- | --- |
| Nombre del archivo | Furniture_1.csv |
| Origen | Dataset público de internet (dominio público — solo para pruebas) |
| Formato | CSV (comma-separated values) |
| Total de registros | 2.500 filas de datos |
| Total de variables | 15 columnas |
| Valores nulos | **0 — ningún campo vacío en ningún registro** |
| Encoding | UTF-8 |
| Variables numéricas | 8: price, cost, sales, profit_margin, inventory, discount_percentage, delivery_days, revenue |
| Variables categóricas | 7: category, material, color, location, season, store_type, brand |

**1.3 Descripción de las Variables**

Inventario completo de variables con tipo, rango observado y descripción de negocio:

| **Variable** | **Tipo** | **Rango / Valores** | **Descripción de Negocio** |
| --- | --- | --- | --- |
| price | Numérico | 50.70 – 499.87 | Precio de venta unitario del producto (USD) |
| cost | Numérico | 26.51 – 447.02 | Costo unitario del producto para la empresa |
| sales | Entero | 1 – 49 unidades | Cantidad de unidades vendidas por transacción |
| profit_margin | Numérico % | 10.02% – 50.00% | Porcentaje de margen de ganancia unitario |
| inventory | Entero | 0 – 199 unidades | Unidades disponibles en stock al momento del registro |
| discount_% | Numérico % | 0.01% – 29.99% | Porcentaje de descuento aplicado a la venta |
| delivery_days | Entero | 1 – 9 días | Días necesarios para entregar el producto al cliente |
| category | Categórico | 5 categorías | Tipo de mueble: Bed, Chair, Desk, Sofa, Table |
| material | Categórico | 5 materiales | Fabric, Glass, Metal, Plastic, Wood |
| color | Categórico | 6 colores | Black, Blue, Brown, Green, Red, White |
| location | Categórico | 3 zonas | Rural, Suburban, Urban |
| season | Categórico | 4 temporadas | Spring, Summer, Fall, Winter |
| store_type | Categórico | 2 canales | Online, Retail |
| revenue | Numérico | -14,214.57 – 32,922.08 | **Ingreso total. ⚠ Valores negativos en el 19.3% de registros** |

**2\. Descripción de los Datos**

**2.1 Código — Estadísticas Descriptivas**

Se calculan las métricas de tendencia central y dispersión para las 8 variables numéricas, y la distribución de frecuencias para las 7 variables categóricas.

**🐍 Python — Código**

*\# ── Estadísticas descriptivas — variables numéricas ───────────────────*

desc = df\[num\_cols\].describe()

**print**(desc\[\['mean','50%','std','min','max'\]\].round(2))

*\# ── Distribución de variables categóricas ─────────────────────────────*

**for** col **in** cat\_cols:

vc = df\[col\].value\_counts()

pct = (vc / len(df) \* 100).round(1)

**print**(f'\\n{col}:')

**for** k **in** vc.index:

**print**(f' {k}: {vc\[k\]} ({pct\[k\]}%)')

**2.2 Tabla — Estadísticas Descriptivas (Variables Numéricas)**

La siguiente tabla resume las medidas de tendencia central y dispersión para cada variable numérica:

![](./CRISP_DM_Fase2_MubleriaLopez_v2_images/image-001.png)

*Figura 1. Estadísticas descriptivas: media, mediana, desviación estándar, mínimo y máximo de las 8 variables numéricas.*

**✔ Hallazgo positivo:** No se encontraron valores nulos (missing values) en ninguna de las 15 variables del dataset. Esto es un indicador de buena calidad inicial de los datos.

**⚠ Hallazgo importante:** La variable revenue presenta 482 registros con valores negativos (19.3% del total), lo que indica ventas que generaron pérdidas. Se analiza en detalle en la Sección 4.

**2.3 Código — Distribución de Variables Categóricas**

Se generan gráficos de barras para visualizar la distribución de frecuencias de cada variable categórica.

**🐍 Python — Código**

*\# ── Distribución de variables categóricas ─────────────────────────────*

fig, axes = plt.subplots(2, 4, figsize=(16, 7))

fig.suptitle('Distribución de Variables Categóricas',

fontsize=15, fontweight='bold')

**for** idx, (col, ax) **in** enumerate(zip(cat\_cols, axes.flatten())):

vc = df\[col\].value\_counts()

ax.bar(vc.index, vc.values, edgecolor='white')

ax.set\_title(col)

ax.set\_ylabel('Frecuencia')

ax.tick\_params(axis='x', rotation=30)

**for** bar **in** ax.patches:

h = bar.get\_height()

ax.text(bar.get\_x() + bar.get\_width()/2, h + 10,

f'{h/len(df)\*100:.1f}%', ha='center', fontsize=9)

axes\[1\]\[3\].set\_visible(**False**) *\# 7 vars en cuadrícula 2x4*

plt.tight\_layout()

plt.savefig('03\_vars\_categoricas.png', dpi=150, bbox\_inches='tight')

plt.show()

**2.4 Gráfica — Distribución de Variables Categóricas**

Una distribución equilibrada entre categorías es deseable para el entrenamiento de modelos de Machine Learning:

![](./CRISP_DM_Fase2_MubleriaLopez_v2_images/image-002.png)

*Figura 2. Distribución de frecuencias de las 7 variables categóricas. Porcentaje del total en cada barra.*

**✔ Distribución equilibrada:** Todas las variables categóricas presentan una distribución relativamente uniforme entre sus categorías. Esto es favorable para el entrenamiento de modelos, ya que evita sesgos por desequilibrio de clases.

**3\. Exploración de Datos — Hallazgos Clave**

**3.1 Código — Histogramas y Boxplots de Variables Numéricas**

Los histogramas permiten visualizar la distribución de cada variable numérica. Los boxplots complementan identificando outliers mediante el método IQR.

**🐍 Python — Código**

*\# ── Histogramas ───────────────────────────────────────────────────────*

fig, axes = plt.subplots(2, 4, figsize=(16, 7))

fig.suptitle('Distribución de Variables Numéricas', fontsize=15,

fontweight='bold')

**for** idx, (col, ax) **in** enumerate(zip(num\_cols, axes.flatten())):

ax.hist(df\[col\], bins=30, edgecolor='white', linewidth=0.6)

ax.axvline(df\[col\].mean(), linestyle='--', linewidth=1.5,

label=f'Media: {df\[col\].mean():.1f}')

ax.axvline(df\[col\].median(), linestyle=':', linewidth=1.5,

label=f'Mediana: {df\[col\].median():.1f}')

ax.set\_title(col)

ax.legend(fontsize=8)

plt.tight\_layout()

plt.savefig('04\_histogramas\_numericas.png', dpi=150, bbox\_inches='tight')

plt.show()

*\# ── Boxplots — detección de outliers ──────────────────────────────────*

fig, axes = plt.subplots(2, 4, figsize=(16, 7))

fig.suptitle('Boxplots — Detección de Valores Atípicos', fontsize=15)

**for** idx, (col, ax) **in** enumerate(zip(num\_cols, axes.flatten())):

ax.boxplot(df\[col\].dropna(), patch\_artist=**True**,

medianprops=dict(color='black', linewidth=2))

q1 = df\[col\].quantile(0.25)

q3 = df\[col\].quantile(0.75)

iqr = q3 - q1

out = df\[col\]\[(df\[col\] < q1-1.5\*iqr) | (df\[col\] > q3+1.5\*iqr)\]

ax.set\_title(f'{col}\\n({len(out)} outliers)')

ax.set\_xticks(\[\])

plt.tight\_layout()

plt.savefig('05\_boxplots.png', dpi=150, bbox\_inches='tight')

plt.show()

**3.2 Gráficas — Histogramas y Boxplots**

![](./CRISP_DM_Fase2_MubleriaLopez_v2_images/image-003.png)

*Figura 3. Histogramas de las 8 variables numéricas. Línea discontinua = media, punteada = mediana.*

![](./CRISP_DM_Fase2_MubleriaLopez_v2_images/image-004.png)

*Figura 4. Boxplots de las 8 variables numéricas. Los puntos fuera de los bigotes son outliers (solo revenue tiene outliers significativos).*

**3.3 Código — Comportamiento de las Ventas por Temporada**

Se analiza el revenue promedio por temporada y el porcentaje de transacciones con pérdida por categoría.

**🐍 Python — Código**

*\# ── Revenue promedio por temporada ───────────────────────────────────*

orden = \['Spring', 'Fall', 'Summer', 'Winter'\]

rev\_mean = df.groupby('season')\['revenue'\].mean().reindex(orden)

rev\_std = df.groupby('season')\['revenue'\].std().reindex(orden)

fig, axes = plt.subplots(1, 2, figsize=(13, 5))

fig.suptitle('Análisis de Revenue por Temporada', fontsize=14)

*\# Revenue promedio con barra de error*

axes\[0\].bar(orden, rev\_mean.values, yerr=rev\_std.values, capsize=5)

axes\[0\].axhline(df\['revenue'\].mean(), linestyle='--', color='red',

label='Media global')

axes\[0\].set\_title('Revenue Promedio por Temporada')

axes\[0\].legend()

*\# % Revenue negativo por categoría*

neg\_pct = df.groupby('category').apply(

**lambda** x: (x\['revenue'\] < 0).mean() \* 100

).sort\_values(ascending=**False**)

axes\[1\].bar(neg\_pct.index, neg\_pct.values)

axes\[1\].axhline(19.3, linestyle='--', color='red', label='Global: 19.3%')

axes\[1\].set\_title('% Revenue Negativo por Categoría')

axes\[1\].legend()

plt.tight\_layout()

plt.savefig('07\_revenue\_temporada.png', dpi=150, bbox\_inches='tight')

plt.show()

*\# Resultados:*

**for** s **in** orden:

m = df\[df\['season'\]==s\]\['revenue'\].mean()

**print**(f'{s}: revenue promedio = ${m:,.2f}')

**3.4 Gráfica — Revenue por Temporada**

![](./CRISP_DM_Fase2_MubleriaLopez_v2_images/image-005.png)

*Figura 5. Izquierda: revenue promedio por temporada (Spring > Fall > Summer > Winter). Derecha: % revenue negativo por categoría (distribución uniforme).*

Al analizar el ingreso promedio (revenue) por temporada, se identifican las siguientes diferencias:

| **Temporada** | **Registros** | **Revenue Promedio** | **Interpretación** |
| --- | --- | --- | --- |
| **Spring** | 614 | **$ 6,225.82** | Temporada de mayor ingreso promedio. Alta prioridad de abastecimiento. |
| **Fall** | 651 | **$ 6,020.72** | Segunda temporada en ingresos. Mayor volumen de registros. |
| **Summer** | 584 | **$ 5,946.16** | Ingresos similares a Fall. Canal Online más activo en verano. |
| **Winter** | 651 | **$ 5,533.69** | Temporada de menor ingreso promedio. Mayor riesgo de sobre-inventario. |

**ℹ Implicación para el negocio:** Spring es la temporada de mayor rentabilidad, seguida de Fall y Summer. Winter presenta los menores ingresos promedio, por lo que se recomienda reducir pedidos de reposición en esa temporada y anticipar abastecimiento hacia Spring.

**3.5 Código — Comportamiento de Ventas por Categoría e Inventario**

Se analiza el nivel de inventario bajo por categoría y la distribución del stock disponible.

**🐍 Python — Código**

*\# ── Análisis de inventario bajo ──────────────────────────────────────*

UMBRAL = 20 *\# Configurable (RF-06)*

low\_pct = df.groupby('category').apply(

**lambda** x: (x\['inventory'\] < UMBRAL).mean() \* 100

).sort\_values(ascending=**False**)

fig, axes = plt.subplots(1, 2, figsize=(13, 5))

axes\[0\].bar(low\_pct.index, low\_pct.values)

axes\[0\].axhline(10.2, linestyle='--', label='Promedio: 10.2%')

axes\[0\].set\_title(f'% Registros con Inventario < {UMBRAL} uds')

axes\[0\].legend()

axes\[1\].hist(df\['inventory'\], bins=40, edgecolor='white')

axes\[1\].axvline(UMBRAL, color='red', linewidth=2.5, linestyle='--',

label=f'Umbral ({UMBRAL} uds)')

axes\[1\].axvline(df\['inventory'\].mean(), color='teal', linewidth=2,

linestyle=':', label=f'Media: {df\["inventory"\].mean():.0f} uds')

axes\[1\].set\_title('Distribución del Inventario Disponible')

axes\[1\].legend()

plt.tight\_layout()

plt.savefig('08\_inventario\_bajo.png', dpi=150, bbox\_inches='tight')

plt.show()

**print**('% inventario bajo por categoría:')

**for** cat, pct **in** low\_pct.items():

nivel = 'ALTO' **if** pct > 12 **else** 'MEDIO' **if** pct > 10 **else** 'BAJO'

**print**(f' {cat}: {pct:.1f}% — Riesgo {nivel}')

**3.6 Gráfica — Inventario por Categoría**

![](./CRISP_DM_Fase2_MubleriaLopez_v2_images/image-006.png)

*Figura 6. Izquierda: % de registros con inventario bajo (<20 uds) por categoría. Derecha: distribución del inventario — zona roja indica umbral de alerta.*

El análisis de unidades vendidas e inventario bajo por categoría revela lo siguiente:

| **Categoría** | **Registros** | **Ventas Promedio** | **Inventario Bajo (<20)** | **Riesgo de Quiebre** |
| --- | --- | --- | --- | --- |
| Sofa | 488 | 25.79 uds. | 38 registros (7.8%) | **BAJO** |
| Table | 533 | 24.99 uds. | 60 registros (11.3%) | **MEDIO** |
| Bed | 481 | 24.88 uds. | 45 registros (9.4%) | **MEDIO** |
| Chair | 497 | 24.72 uds. | 50 registros (10.1%) | **MEDIO** |
| **Desk** | 501 | 24.25 uds. | **62 registros (12.4%)** | **ALTO** |

**⚠ Alerta de inventario:** La categoría Desk es la que presenta mayor porcentaje de registros con inventario bajo (12.4%), seguida de Table (11.3%). Estas categorías deben ser monitoreadas con mayor frecuencia. El sistema de alertas debe priorizarlas.

**3.7 Código — Comparación entre Canales de Venta**

**🐍 Python — Código**

*\# ── Revenue promedio por canal de venta ──────────────────────────────*

canal\_rev = df.groupby('store\_type')\['revenue'\].agg(\['mean','count'\])

**print**(canal\_rev.round(2))

*\# Retail: mean=6050 | Online: mean=5814*

fig, axes = plt.subplots(1, 2, figsize=(13, 5))

axes\[0\].bar(canal\_rev.index, canal\_rev\['mean'\])

axes\[0\].set\_title('Revenue Promedio por Canal')

*\# Unidades vendidas por marca*

marca = df.groupby('brand')\['sales'\].sum().sort\_values(ascending=**False**)

axes\[1\].bar(marca.index, marca.values)

axes\[1\].set\_title('Unidades Vendidas por Marca')

plt.tight\_layout()

plt.savefig('10\_canal\_marca.png', dpi=150, bbox\_inches='tight')

plt.show()

**3.8 Gráfica — Canal de Venta y Marca**

![](./CRISP_DM_Fase2_MubleriaLopez_v2_images/image-007.png)

*Figura 7. Izquierda: revenue promedio por canal (Retail > Online). Derecha: total unidades vendidas por marca (distribución equilibrada).*

Al comparar el comportamiento entre los canales Online y Retail:

| **Canal** | **Registros** | **Revenue Promedio** | **Observación** |
| --- | --- | --- | --- |
| **Retail** | 1,193 (47.7%) | **$ 6,050.20** | Mayor ingreso promedio por transacción. Posiblemente mayor precio de venta presencial. |
| **Online** | 1,307 (52.3%) | **$ 5,814.26** | Mayor volumen de transacciones pero menor ingreso promedio. Mayor uso de descuentos. |

**ℹ Implicación para el negocio:** Aunque Online tiene más transacciones, Retail genera mayor ingreso promedio por venta. Con datos reales de la empresa se verificará si este patrón se mantiene y si la estrategia de descuentos difiere entre canales.

**3.9 Código — Análisis de Correlaciones entre Variables Numéricas**

Se calcula la matriz de correlaciones de Pearson y se visualiza mediante un mapa de calor.

**🐍 Python — Código**

*\# ── Mapa de calor de correlaciones ───────────────────────────────────*

**import** numpy **as** np

corr = df\[num\_cols\].corr()

mask = np.triu(np.ones\_like(corr, dtype=bool))

cmap = sns.diverging\_palette(220, 10, as\_cmap=**True**)

fig, ax = plt.subplots(figsize=(10, 7.5))

sns.heatmap(corr, mask=mask, annot=**True**, fmt='.2f',

cmap=cmap, center=0, vmin=-1, vmax=1,

square=**True**, linewidths=0.5, ax=ax,

annot\_kws={'size': 11, 'weight': 'bold'})

ax.set\_title('Matriz de Correlaciones — Variables Numéricas')

plt.tight\_layout()

plt.savefig('06\_correlaciones.png', dpi=150, bbox\_inches='tight')

plt.show()

*\# Imprimir correlaciones relevantes (|r| >= 0.35)*

**for** i **in** range(len(corr)):

**for** j **in** range(i):

val = corr.iloc\[i, j\]

**if** abs(val) >= 0.35:

**print**(f'{corr.index\[i\]} vs {corr.columns\[j\]}: r={val:.3f}')

*\# sales vs revenue: r = 0.496*

*\# price vs revenue: r = 0.383*

*\# cost vs revenue: r = 0.361*

**3.10 Gráfica — Mapa de Calor de Correlaciones**

![](./CRISP_DM_Fase2_MubleriaLopez_v2_images/image-008.png)

*Figura 8. Matriz de correlaciones de Pearson. Los recuadros verdes destacan correlaciones con |r| ≥ 0.35. Escala: rojo = negativa, azul = positiva.*

La siguiente tabla resume los resultados más relevantes de la matriz de correlaciones:

| **Par de Variables** | **Correlación (r)** | **Tipo de Relación** | **Interpretación para el Modelo** |
| --- | --- | --- | --- |
| **sales → revenue** | **r = 0.496** | Positiva moderada | Variable predictora principal del modelo de regresión. |
| **price → revenue** | **r = 0.383** | Positiva moderada | Segunda variable predictora en importancia. |
| **cost → revenue** | **r = 0.361** | Positiva moderada | Correlacionada con price — no es predictor independiente puro. |
| discount → revenue | **r = -0.079** | Casi nula | El descuento NO explica el revenue negativo. |
| discount → profit_margin | **r = -0.001** | Prácticamente nula | Variables independientes entre sí. |
| price → sales | **r = -0.006** | Prácticamente nula | El precio no afecta el volumen de ventas. |
| inventory → sales | **r = -0.029** | Prácticamente nula | No hay relación lineal entre stock y ventas. |

**⚠ Hallazgo relevante para el modelado:** Las variables sales y price son las más correlacionadas con revenue y serán las variables predictoras principales del modelo. El descuento tiene correlación casi nula con revenue (r=-0.079), lo que confirma que el revenue negativo no se debe al descuento, sino al bajo volumen de ventas.

**4\. Evaluación de la Calidad de los Datos**

**4.1 Código — Verificación de Calidad**

**🐍 Python — Código**

*\# ── Verificación completa de calidad de datos ────────────────────────*

**print**('=== VALORES NULOS ===')

**print**(df.isnull().sum()) *\# Resultado: todos en 0*

**print**('\\n=== DUPLICADOS ===')

**print**(f'Filas duplicadas: {df.duplicated().sum()}') *\# 0*

**print**('\\n=== REVENUE NEGATIVO ===')

neg = df\[df\['revenue'\] < 0\]

**print**(f'Registros con revenue < 0: {len(neg)} ({len(neg)/len(df)\*100:.1f}%)')

*\# 482 registros (19.3%)*

**print**('\\n=== OUTLIERS REVENUE — Método IQR ===')

q1 = df\['revenue'\].quantile(0.25) *\# 1221.72*

q3 = df\['revenue'\].quantile(0.75) *\# 10242.33*

iqr = q3 - q1 *\# 9020.62*

lower = q1 - 1.5 \* iqr *\# -12309.21*

upper = q3 + 1.5 \* iqr *\# 23773.26*

out = df\[(df\['revenue'\] < lower) | (df\['revenue'\] > upper)\]

**print**(f'Outliers: {len(out)} ({len(out)/len(df)\*100:.1f}%)')

*\# 22 outliers (0.9%)*

**print**('\\n=== CONSISTENCIA DE TIPOS ===')

**print**(df.dtypes) *\# Todos los tipos son correctos*

**4.2 Tabla — Resumen de Calidad**

La siguiente tabla muestra la verificación de calidad sobre las 37.500 celdas del dataset (2.500 × 15):

![](./CRISP_DM_Fase2_MubleriaLopez_v2_images/image-009.png)

*Figura 9. Resumen de calidad del dataset Furniture\_1.csv — Estado de cada criterio de calidad.*

**4.3 Código — Análisis del Revenue Negativo**

Se comparan las características promedio de transacciones con revenue positivo versus negativo para identificar la causa real.

**🐍 Python — Código**

*\# ── Causa del revenue negativo ───────────────────────────────────────*

pos = df\[df\['revenue'\] >= 0\]

neg = df\[df\['revenue'\] < 0\]

**print**('=== COMPARACIÓN REVENUE POSITIVO vs NEGATIVO ===')

**for** var **in** \['sales','price','discount\_percentage','profit\_margin'\]:

**print**(f'{var}:'

f' Positivo={pos\[var\].mean():.2f} |'

f' Negativo={neg\[var\].mean():.2f}')

*\# Resultados:*

*\# sales: pos=27.14 | neg=15.66 ← DIFERENCIA CLAVE*

*\# price: pos=286.07 | neg=226.03*

*\# discount %: pos=14.86 | neg=15.32 ← diferencia mínima (0.46%)*

*\# profit\_mg: pos=30.11 | neg=30.63 ← diferencia mínima*

*\# Correlaciones que confirman la causa*

r\_disc = df\[\['discount\_percentage','revenue'\]\].corr().iloc\[0,1\]

r\_sales = df\[\['sales','revenue'\]\].corr().iloc\[0,1\]

**print**(f'r discount→revenue: {r\_disc:.3f}') *\# -0.079 (casi nula)*

**print**(f'r sales→revenue: {r\_sales:.3f}') *\# 0.496 (moderada)*

**print**('CONCLUSIÓN: La causa es el BAJO VOLUMEN DE VENTAS.')

**4.4 Gráfica — Revenue Negativo: Análisis Comparativo**

![](./CRISP_DM_Fase2_MubleriaLopez_v2_images/image-010.png)

*Figura 10. Izquierda: comparación de promedios positivo vs negativo. Derecha: scatter sales vs revenue — puntos rojos indican pérdidas.*

Comparando las características promedio entre registros con revenue positivo y negativo:

| **Variable** | **Revenue Positivo** | **Revenue Negativo** | **Conclusión** |
| --- | --- | --- | --- |
| **sales (unidades)** | **27.14 unidades** | **15.66 unidades** | **El bajo volumen de ventas es la causa principal del revenue negativo.** |
| price (precio) | $ 286.07 | $ 226.03 | Productos más baratos tienen mayor riesgo de pérdida con pocas ventas. |
| discount_percent. | 14.86% | 15.32% | Diferencia mínima (0.46%). El descuento NO es la causa. |
| profit_margin | 30.11% | 30.63% | Margen similar. El problema es el volumen, no la estructura de costos. |

**✔ Conclusión del análisis:** El revenue negativo ocurre cuando se venden muy pocas unidades (promedio 15.66) de productos de precio bajo (promedio $226). No es un error de datos: refleja transacciones reales con pérdida. En la Fase 3 se decidirá el tratamiento adecuado.

**4.5 Código — Outliers en Revenue (IQR)**

**🐍 Python — Código**

*\# ── Análisis de outliers en revenue — método IQR ─────────────────────*

q1 = df\['revenue'\].quantile(0.25) *\# Q1 = 1,221.72*

q3 = df\['revenue'\].quantile(0.75) *\# Q3 = 10,242.33*

iqr = q3 - q1 *\# IQR = 9,020.62*

lower = q1 - 1.5 \* iqr *\# Límite inferior: -12,309.21*

upper = q3 + 1.5 \* iqr *\# Límite superior: 23,773.26*

outliers = df\[(df\['revenue'\] < lower) | (df\['revenue'\] > upper)\]

**print**(f'Q1={q1:.2f} Q3={q3:.2f} IQR={iqr:.2f}')

**print**(f'Límite inferior: {lower:.2f}')

**print**(f'Límite superior: {upper:.2f}')

**print**(f'Outliers detectados: {len(outliers)} ({len(outliers)/len(df)\*100:.1f}%)')

*\# Resultado: 22 outliers (0.9%)*

**print**(f'Revenue mínimo outlier: {outliers\["revenue"\].min():.2f}')

**print**(f'Revenue máximo outlier: {outliers\["revenue"\].max():.2f}')

| **Parámetro** | **Valor** | **Detalle** |
| --- | --- | --- |
| Q1 (percentil 25) | $ 1,221.72 | El 25% de los registros tiene revenue menor a este valor |
| Q3 (percentil 75) | $ 10,242.33 | El 75% de los registros tiene revenue menor a este valor |
| IQR (Q3 – Q1) | $ 9,020.62 | Rango intercuartílico |
| Límite inferior (Q1 – 1.5×IQR) | – $ 12,309.21 | Valores por debajo de este umbral son outliers |
| Límite superior (Q3 + 1.5×IQR) | $ 23,773.26 | Valores por encima de este umbral son outliers |
| **Outliers detectados** | **22 registros (0.9%)** | Valores entre –$14,214 y +$32,922 que superan los límites |

**⚠ Tratamiento propuesto:** Los 22 outliers de revenue representan el 0.9% del dataset y tienen bajo impacto general. En la Fase 3 se evaluará si se aplica winsorización (reemplazarlos por los valores límite) o si se conservan para capturar la variabilidad real del negocio.

**5\. Resumen de Hallazgos y Acciones para la Fase 3**

**5.1 Tabla y Gráfica — Resumen de Hallazgos**

La siguiente tabla consolida todos los hallazgos del EDA y define las acciones de preparación de datos que se realizarán en la Fase 3:

![](./CRISP_DM_Fase2_MubleriaLopez_v2_images/image-011.png)

*Figura 11. Tabla consolidada de los 8 hallazgos del EDA con prioridad y acción concreta para la Fase 3.*

**5.2 Código — Feature Engineering (Fase 3)**

Con base en los hallazgos del EDA, el siguiente código muestra las transformaciones que se aplicarán en la Fase 3:

**🐍 Python — Código**

*\# ── Feature Engineering — Fase 3 ────────────────────────────────────*

*\# 1. Variable binaria para clasificador de pérdidas (H-02)*

df\['es\_perdida'\] = (df\['revenue'\] < 0).astype(int)

*\# 0 = transacción rentable | 1 = transacción con pérdida*

*\# 2. Variable de alerta de inventario (H-04)*

UMBRAL = 20 *\# Umbral configurable (default RF-06)*

df\['alerta\_inventario'\] = (df\['inventory'\] < UMBRAL).astype(int)

*\# 0 = stock OK | 1 = inventario bajo (activa alerta RF-06)*

*\# 3. Tratamiento de outliers en revenue — winsorización (H-03)*

p1 = df\['revenue'\].quantile(0.01)

p99 = df\['revenue'\].quantile(0.99)

df\['revenue\_tratado'\] = df\['revenue'\].clip(p1, p99)

*\# 4. One-Hot Encoding para variables categóricas (H-05)*

df\_encoded = pd.get\_dummies(

df,

columns=\['category', 'season', 'store\_type', 'location'\],

drop\_first=**True** *\# elimina una columna para evitar multicolinealidad*

)

**print**('Shape antes del encoding: ', df.shape) *\# (2500, 15)*

**print**('Shape después del encoding:', df\_encoded.shape) *\# (2500, ~25)*

**6\. Conclusiones de la Fase 2**

El Análisis Exploratorio de Datos (EDA) realizado sobre el dataset Furniture\_1.csv permite concluir lo siguiente:

• El dataset tiene buena calidad inicial: no presenta valores nulos, no hay duplicados y todos los tipos de datos son consistentes. Esto es un punto de partida favorable para el proyecto.

• El hallazgo más importante es el revenue negativo en el 19.3% de los registros. El análisis confirma que la causa es el bajo volumen de ventas (promedio 15.66 unidades) y no los descuentos. Estos registros son datos válidos del negocio, no errores.

• Las variables sales y price son las principales predictoras del revenue, con correlaciones de r = 0.496 y r = 0.383 respectivamente. Estas serán las variables de mayor importancia en el modelo de la Fase 4.

• La temporada Spring genera el mayor ingreso promedio ($6,225.82), mientras que Winter genera el menor ($5,533.69). Este patrón debe incluirse en el modelo para mejorar las predicciones estacionales.

• La categoría Desk presenta el mayor riesgo de quiebre de stock (12.4% de sus registros con inventario bajo), seguida de Table (11.3%). El sistema de alertas debe priorizar estas categorías.

• Todos los hallazgos tienen un plan de acción definido para la Fase 3 de Preparación de Datos.

**El proyecto está listo para avanzar a la Fase 3: Preparación de Datos, donde se aplicarán las transformaciones necesarias (codificación de variables categóricas, tratamiento de outliers, creación de nuevas variables) para dejar el dataset listo para el entrenamiento del modelo.**