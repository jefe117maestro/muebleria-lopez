**HISTORIAS DE USUARIO**

*Criterios de Aceptación y Escenarios de Prueba*

*Formato: Como / Quiero / Para + Given / When / Then*

**Sistema de Análisis y Predicción de Ventas**

Mueblería López — Bucaramanga, Colombia

Versión 2.0 | Marzo 2026 | 8 historias | Vinculadas a RF-01 – RF-08 (IEEE 830)

# **1\. Introducción**

Este documento contiene las Historias de Usuario del Sistema de Análisis y Predicción de Ventas para Mueblería López, elaboradas bajo el formato estándar del desarrollo ágil:

"Como \[**rol**\], quiero \[**funcionalidad**\], para \[**beneficio de negocio**\]"

Cada historia incluye: metadatos (requisito funcional vinculado, prioridad, puntos de historia), criterios de aceptación verificables y al menos un escenario de prueba en formato Given/When/Then.

## **Actores del Sistema**

| **Actor** | **Tipo** | **Descripción** |
| --- | --- | --- |
| **Administrador** | Humano — primario | Dueño de Mueblería López. Toma decisiones de inventario y ventas. Usuario principal del sistema. |
| **Empleado / Vendedor** | Humano — secundario | Personal de planta. Consulta información de productos e inventario disponible. |
| **Base de Datos** | No humano | Actor técnico que almacena los datos procesados y los resultados de predicciones. |
| **Servidor / Sistema** | No humano | Actor técnico que ejecuta los procesos de limpieza, modelado y generación de alertas. |

**✎ Corrección aplicada:** HI-CA-02 en la versión original decía 'Como sistema' — el actor de una historia de usuario siempre debe ser una persona (rol humano). Se corrigió a 'Como administrador'. Adicionalmente, HI-CA-07 era una repetición de HI-CA-04. Se reescribió para cubrir la configuración de preferencias visuales del usuario, diferenciándola claramente.

## **Escala de Estimación — Puntos de Historia**

| **Puntos** | **Complejidad** | **Descripción** |
| --- | --- | --- |
| **1** | Trivial | Funcionalidad simple, sin lógica compleja. Estimación: &lt; 2 horas de desarrollo. |
| **2** | Simple | Funcionalidad sencilla con algo de lógica. Estimación: 2 – 4 horas. |
| **3** | Moderada | Requiere diseño y pruebas moderadas. Estimación: 4 – 8 horas. |
| **5** | Compleja | Involucra ML, lógica de negocio o integración entre módulos. Estimación: 1 – 2 días. |
| **8** | Muy compleja | Alta incertidumbre técnica. Puede requerir subdividirse en historias más pequeñas. |

**HI-CA-01** — Carga de Archivos de Datos

| **Requisito Vinculado** | **Prioridad** | **Puntos de Historia** | **Actor Principal** |
| --- | --- | --- | --- |
| **RF-01** | **Alta** | **3** | administrador |

| **Como** administrador   **quiero** cargar archivos de ventas en formato CSV o Excel desde mi computador   **para** poder analizar la información histórica del negocio y obtener predicciones |
| --- |

**✔ Criterios de Aceptación**

| **ID** | **Criterio verificable** |
| --- | --- |
| **CA-01** | El sistema muestra un selector de archivos que permite navegar por el sistema de archivos local del computador. |
| **CA-02** | El sistema acepta archivos con extensión .csv y .xlsx sin generar errores. |
| **CA-03** | Si el archivo tiene un formato no soportado (.pdf, .txt, etc.), el sistema muestra el mensaje: 'Formato de archivo no compatible. Por favor seleccione un archivo .csv o .xlsx'. |
| **CA-04** | Una vez cargado, el sistema muestra un resumen con: número de registros cargados, número de columnas detectadas y nombre del archivo. |
| **CA-05** | El tiempo de carga de un archivo de hasta 10.000 registros no supera los 10 segundos en un computador estándar. |

**▶ Escenarios de Prueba (Given / When / Then)**

**Escenario 1: Carga exitosa de archivo CSV válido**

**Dado que** el administrador tiene un archivo ventas\_2025.csv con 2.500 registros en su escritorio

**Cuando** selecciona el archivo desde el selector y confirma la carga

**Entonces** el sistema carga los datos correctamente y muestra el resumen: '2.500 registros cargados, 15 columnas detectadas. Archivo: ventas\_2025.csv'

**Escenario 2: Intento de carga con formato incorrecto**

**Dado que** el administrador selecciona por error un archivo ventas.pdf

**Cuando** intenta cargarlo en el sistema

**Entonces** el sistema rechaza el archivo y muestra el mensaje de error correspondiente, sin afectar los datos previamente cargados

**✦ Definición de Hecho (Definition of Done)**

*El módulo de carga está implementado, probado con archivos CSV y Excel de diferentes tamaños, y el administrador puede cargarlo sin asistencia técnica.*

**HI-CA-02** — Validación y Limpieza de Datos

| **Requisito Vinculado** | **Prioridad** | **Puntos de Historia** | **Actor Principal** |
| --- | --- | --- | --- |
| **RF-02** | **Alta** | **5** | administrador |

| **Como** administrador   **quiero** que el sistema identifique y me muestre los problemas de calidad en los datos cargados   **para** garantizar que los resultados y predicciones generados sean confiables |
| --- |

**✔ Criterios de Aceptación**

| **ID** | **Criterio verificable** |
| --- | --- |
| **CA-01** | El sistema detecta y reporta el número exacto de valores nulos (vacíos) por columna tras la carga. |
| **CA-02** | El sistema detecta y reporta el número de filas duplicadas en el dataset. |
| **CA-03** | El sistema detecta valores fuera del rango esperado (ej.: precio negativo, inventario negativo) y los lista al usuario. |
| **CA-04** | El administrador puede elegir entre: eliminar los registros con problemas o conservarlos con una marca de advertencia. |
| **CA-05** | Tras aplicar la limpieza, el sistema muestra un resumen: 'Se eliminaron X registros con problemas. Quedan Y registros disponibles para análisis'. |
| **CA-06** | El proceso de limpieza completo no supera los 15 segundos para un dataset de 10.000 registros. |

**▶ Escenarios de Prueba (Given / When / Then)**

**Escenario 1: Detección automática de valores nulos**

**Dado que** el administrador carga un archivo que tiene 12 registros con el campo 'sales' vacío

**Cuando** el sistema ejecuta el proceso de validación

**Entonces** el sistema muestra el reporte de calidad indicando: 'Columna sales: 12 valores nulos detectados' con la opción de eliminarlos o conservarlos

**Escenario 2: Limpieza confirmada por el usuario**

**Dado que** el sistema ha detectado 12 registros con valores nulos y el administrador decide eliminarlos

**Cuando** confirma la acción 'Eliminar registros con problemas'

**Entonces** el dataset queda con 2.488 registros limpios y el sistema confirma: 'Limpieza completada. 12 registros eliminados'

**✎ Corrección aplicada:** En la versión original esta historia decía 'Como sistema' — un actor no humano. Se corrigió a 'Como administrador', ya que es el administrador quien decide sobre la calidad de los datos, no el sistema de forma autónoma. Los criterios de aceptación también se hicieron medibles y verificables.

**✦ Definición de Hecho (Definition of Done)**

*El módulo de validación detecta nulos, duplicados y valores fuera de rango. El administrador puede revisar y aprobar la limpieza antes de proceder al análisis.*

**HI-CA-03** — Predicción de Ventas

| **Requisito Vinculado** | **Prioridad** | **Puntos de Historia** | **Actor Principal** |
| --- | --- | --- | --- |
| **RF-03** | **Alta** | **8** | administrador |

| **Como** administrador   **quiero** obtener una predicción del volumen de ventas para los próximos períodos   **para** anticipar la demanda, planificar el abastecimiento y reducir el riesgo de quiebre de stock |
| --- |

**✔ Criterios de Aceptación**

| **ID** | **Criterio verificable** |
| --- | --- |
| **CA-01** | El sistema entrena un modelo de regresión con los datos históricos cargados y genera una predicción de ventas. |
| **CA-02** | La predicción muestra el valor estimado de ventas (en unidades o ingresos) para el período siguiente. |
| **CA-03** | El resultado se presenta mediante un gráfico que compara los valores históricos reales con los valores predichos. |
| **CA-04** | El sistema muestra un indicador de confiabilidad del modelo (ej.: 'Precisión estimada: 85%') de forma comprensible para el administrador, sin tecnicismos. |
| **CA-05** | Si el dataset tiene menos de 50 registros, el sistema advierte: 'Los datos disponibles son insuficientes para una predicción confiable. Se recomienda cargar más datos históricos'. |
| **CA-06** | El proceso completo de entrenamiento y predicción no supera los 30 segundos. |

**▶ Escenarios de Prueba (Given / When / Then)**

**Escenario 1: Generación exitosa de predicción**

**Dado que** el administrador ha cargado y limpiado un dataset con 2.500 registros

**Cuando** solicita generar una predicción de ventas para el siguiente trimestre

**Entonces** el sistema muestra el gráfico de predicción con los valores estimados y el indicador de confiabilidad del modelo

**Escenario 2: Advertencia por datos insuficientes**

**Dado que** el administrador carga un archivo con solo 30 registros históricos

**Cuando** intenta generar una predicción

**Entonces** el sistema muestra la advertencia de datos insuficientes y no genera la predicción hasta que se carguen más datos

**✦ Definición de Hecho (Definition of Done)**

*El modelo genera predicciones coherentes con el comportamiento histórico, el resultado es interpretable por el administrador y el tiempo de respuesta cumple el límite de 30 segundos.*

**HI-CA-04** — Consulta de Reportes de Ventas

| **Requisito Vinculado** | **Prioridad** | **Puntos de Historia** | **Actor Principal** |
| --- | --- | --- | --- |
| **RF-04** | **Media** | **3** | administrador o empleado |

| **Como** administrador o empleado   **quiero** visualizar reportes del comportamiento de ventas con gráficos y tablas de resumen   **para** entender qué productos, temporadas y canales generan más ingresos y tomar mejores decisiones |
| --- |

**✔ Criterios de Aceptación**

| **ID** | **Criterio verificable** |
| --- | --- |
| **CA-01** | El sistema muestra gráficos de barras con las ventas totales por categoría de producto. |
| **CA-02** | El sistema muestra una línea de tendencia de ingresos (revenue) a lo largo del tiempo o por temporada. |
| **CA-03** | El usuario puede filtrar los reportes por categoría, temporada (Spring/Summer/Fall/Winter) o canal de venta (Online/Retail). |
| **CA-04** | Todos los gráficos tienen título, etiquetas de ejes y leyenda en español. |
| **CA-05** | Los reportes se actualizan automáticamente cuando se carga un nuevo dataset. |
| **CA-06** | El tiempo de generación de cualquier reporte no supera los 5 segundos. |

**▶ Escenarios de Prueba (Given / When / Then)**

**Escenario 1: Filtrado de reporte por temporada**

**Dado que** el administrador visualiza el reporte de ventas por categoría

**Cuando** aplica el filtro 'Temporada: Summer'

**Entonces** el gráfico se actualiza mostrando únicamente los datos correspondientes a las ventas de verano, con el título 'Ventas por categoría — Summer'

**Escenario 2: Visualización de tendencia de ingresos**

**Dado que** el dataset cargado contiene ventas de las cuatro temporadas

**Cuando** el usuario selecciona el reporte 'Tendencia de ingresos por temporada'

**Entonces** el sistema muestra una línea de tendencia con los ingresos promedio por temporada, identificando Spring como la de mayor rendimiento

**✦ Definición de Hecho (Definition of Done)**

*Los reportes visualizan correctamente los datos cargados, los filtros funcionan sin errores y un usuario no técnico puede interpretar los resultados sin asistencia.*

**HI-CA-05** — Identificación de Productos Más Vendidos

| **Requisito Vinculado** | **Prioridad** | **Puntos de Historia** | **Actor Principal** |
| --- | --- | --- | --- |
| **RF-05** | **Media** | **2** | empleado |

| **Como** empleado   **quiero** ver un ranking de los productos y categorías con mayor volumen de ventas   **para** identificar los artículos de mayor demanda y priorizar su disponibilidad en el inventario |
| --- |

**✔ Criterios de Aceptación**

| **ID** | **Criterio verificable** |
| --- | --- |
| **CA-01** | El sistema presenta una tabla ordenada de mayor a menor por unidades vendidas, mostrando: categoría, unidades vendidas totales e ingreso total generado. |
| **CA-02** | El ranking incluye al menos el top 10 de categorías o productos más vendidos. |
| **CA-03** | El usuario puede filtrar el ranking por temporada o canal de venta. |
| **CA-04** | El ranking se actualiza automáticamente al cargar nuevos datos. |
| **CA-05** | Si dos productos tienen el mismo volumen de ventas, se ordenan secundariamente por ingresos generados (de mayor a menor). |

**▶ Escenarios de Prueba (Given / When / Then)**

**Escenario 1: Consulta del ranking sin filtros**

**Dado que** el empleado accede a la sección 'Productos más vendidos'

**Cuando** visualiza el ranking general sin aplicar ningún filtro

**Entonces** el sistema muestra una tabla con las 5 categorías ordenadas: Sofa (mayor), Table, Bed, Chair, Desk (menor), con sus respectivas unidades vendidas

**Escenario 2: Ranking filtrado por temporada**

**Dado que** el empleado visualiza el ranking de productos

**Cuando** aplica el filtro 'Temporada: Winter'

**Entonces** el ranking se actualiza mostrando únicamente los productos vendidos en Winter y el empleado puede identificar cuáles tiene mayor demanda en esa época

**✦ Definición de Hecho (Definition of Done)**

*El ranking es correcto según los datos cargados, los filtros funcionan y el empleado puede consultarlo sin asistencia del analista de datos.*

**HI-CA-06** — Alertas de Bajo Inventario

| **Requisito Vinculado** | **Prioridad** | **Puntos de Historia** | **Actor Principal** |
| --- | --- | --- | --- |
| **RF-06** | **Alta** | **3** | administrador |

| **Como** administrador   **quiero** recibir alertas cuando el inventario de un producto esté por debajo del nivel mínimo configurado   **para** anticipar la reposición de productos y evitar quedarse sin stock en momentos de alta demanda |
| --- |

**✔ Criterios de Aceptación**

| **ID** | **Criterio verificable** |
| --- | --- |
| **CA-01** | El sistema detecta automáticamente todos los registros cuya variable 'inventory' esté por debajo del umbral configurado (valor por defecto: 20 unidades). |
| **CA-02** | Las alertas se muestran en una sección visible y destacada, con un indicador visual en color rojo o naranja. |
| **CA-03** | Para cada alerta se muestra: nombre/categoría del producto, nivel de inventario actual y umbral configurado. |
| **CA-04** | El administrador puede cambiar el umbral de alerta desde la configuración del sistema (valor mínimo permitido: 1 unidad). |
| **CA-05** | Si el inventario de un producto es exactamente 0 unidades, se genera una alerta crítica diferenciada con la etiqueta 'SIN STOCK'. |
| **CA-06** | La lista de alertas puede exportarse en formato CSV para su revisión externa. |

**▶ Escenarios de Prueba (Given / When / Then)**

**Escenario 1: Generación automática de alertas**

**Dado que** el dataset cargado incluye 62 registros de Desk con inventario menor a 20 unidades, de los cuales 5 tienen inventario = 0

**Cuando** el sistema ejecuta el análisis de inventario

**Entonces** se muestran 62 alertas en la sección de inventario, con 5 marcadas como 'SIN STOCK' en rojo y el resto como 'BAJO' en naranja

**Escenario 2: Cambio del umbral de alerta**

**Dado que** el umbral actual está configurado en 20 unidades

**Cuando** el administrador lo cambia a 30 unidades y recarga el análisis

**Entonces** el sistema actualiza las alertas mostrando todos los productos con inventario menor a 30 unidades, y el número de alertas puede aumentar respecto al umbral anterior

**✦ Definición de Hecho (Definition of Done)**

*Las alertas se generan correctamente para todos los productos bajo el umbral, la diferenciación visual entre 'BAJO' y 'SIN STOCK' es clara, y el umbral es configurable.*

**HI-CA-07** — Configuración de Preferencias de Visualización

| **Requisito Vinculado** | **Prioridad** | **Puntos de Historia** | **Actor Principal** |
| --- | --- | --- | --- |
| **RF-04** | **Media** | **2** | administrador |

| **Como** administrador   **quiero** poder configurar qué gráficos y métricas se muestran por defecto en el dashboard principal   **para** personalizar la vista del sistema según las necesidades más frecuentes del negocio y ahorrar tiempo en cada sesión |
| --- |

**✔ Criterios de Aceptación**

| **ID** | **Criterio verificable** |
| --- | --- |
| **CA-01** | El sistema permite seleccionar cuáles de los gráficos disponibles (ventas por categoría, tendencia, inventario, predicción) se muestran en la pantalla principal. |
| **CA-02** | La configuración se guarda automáticamente y persiste entre sesiones del sistema. |
| **CA-03** | El administrador puede restablecer la configuración por defecto en cualquier momento con un botón 'Restaurar configuración inicial'. |
| **CA-04** | Los cambios de configuración se aplican de forma inmediata sin necesidad de reiniciar el sistema. |

**▶ Escenarios de Prueba (Given / When / Then)**

**Escenario 1: Guardado de preferencias personalizadas**

**Dado que** el administrador accede a la sección de configuración del dashboard

**Cuando** desmarca el gráfico 'Tendencia de ingresos' y guarda los cambios

**Entonces** la pantalla principal deja de mostrar ese gráfico de forma inmediata, y al abrir el sistema en la siguiente sesión la configuración se mantiene

**Escenario 2: Restablecimiento de configuración por defecto**

**Dado que** el administrador ha personalizado el dashboard y desea volver a la vista original

**Cuando** hace clic en 'Restaurar configuración inicial'

**Entonces** el dashboard vuelve a mostrar todos los gráficos predeterminados del sistema

**✎ Corrección aplicada:** En la versión original esta historia era prácticamente idéntica a HI-CA-04 (ambas sobre 'visualizar gráficos'). Se reescribió para cubrir la personalización del dashboard, diferenciándola claramente de HI-CA-04 que trata sobre la consulta de reportes.

**✦ Definición de Hecho (Definition of Done)**

*El administrador puede personalizar el dashboard, los cambios persisten entre sesiones y la opción de restablecimiento funciona correctamente.*

**HI-CA-08** — Actualización de Datos del Sistema

| **Requisito Vinculado** | **Prioridad** | **Puntos de Historia** | **Actor Principal** |
| --- | --- | --- | --- |
| **RF-07** | **Alta** | **3** | administrador |

| **Como** administrador   **quiero** cargar nuevos archivos de ventas para actualizar la información del sistema   **para** mantener los datos al día y que las predicciones y reportes reflejen la información más reciente del negocio |
| --- |

**✔ Criterios de Aceptación**

| **ID** | **Criterio verificable** |
| --- | --- |
| **CA-01** | El sistema permite elegir entre dos modos de actualización: 'Reemplazar todo' (eliminar datos anteriores) y 'Agregar registros nuevos' (fusionar con los existentes). |
| **CA-02** | En modo 'Agregar', el sistema detecta y descarta automáticamente los registros duplicados del nuevo archivo. |
| **CA-03** | Si el nuevo archivo tiene columnas distintas a las esperadas, el sistema muestra un mensaje de advertencia especificando qué columnas faltan o sobran. |
| **CA-04** | Tras la actualización, el sistema muestra un resumen: 'X registros nuevos agregados. Y registros duplicados omitidos. Total en el sistema: Z registros'. |
| **CA-05** | Todos los reportes, predicciones y alertas se recalculan automáticamente con los nuevos datos al finalizar la actualización. |

**▶ Escenarios de Prueba (Given / When / Then)**

**Escenario 1: Actualización en modo 'Agregar registros'**

**Dado que** el sistema tiene 2.500 registros cargados y el administrador tiene un nuevo archivo con 300 registros del mes actual, de los cuales 20 ya existen en el sistema

**Cuando** selecciona modo 'Agregar registros nuevos' y confirma la carga

**Entonces** el sistema agrega 280 registros nuevos, omite los 20 duplicados y muestra: 'Total en el sistema: 2.780 registros'. Los reportes se actualizan automáticamente.

**Escenario 2: Advertencia por columnas faltantes**

**Dado que** el administrador intenta cargar un archivo nuevo que no tiene la columna 'inventory'

**Cuando** confirma la carga

**Entonces** el sistema muestra la advertencia: 'El archivo no contiene la columna inventory, requerida para el módulo de alertas. El módulo de alertas estará desactivado hasta que se cargue un archivo completo'

**✦ Definición de Hecho (Definition of Done)**

*Ambos modos de actualización funcionan correctamente, los duplicados se gestionan de forma automática y todos los módulos del sistema reflejan los datos actualizados.*

# **2\. Tabla de Priorización y Resumen**

La siguiente tabla consolida todas las historias con su prioridad, estimación en puntos de historia, requisito funcional vinculado y módulo del sistema al que pertenece:

| **ID** | **Historia** | **Prioridad** | **Puntos** | **RF** | **Módulo del Sistema** |
| --- | --- | --- | --- | --- | --- |
| **HI-CA-01** | Carga de archivos de datos | **Alta** | **3** | RF-01 | Módulo de carga y validación |
| **HI-CA-02** | Validación y limpieza de datos | **Alta** | **5** | RF-02 | Módulo de preparación de datos |
| **HI-CA-03** | Predicción de ventas | **Alta** | **8** | RF-03 | Módulo de modelado y predicción |
| **HI-CA-04** | Consulta de reportes de ventas | **Media** | **3** | RF-04 | Módulo de visualización y reportes |
| **HI-CA-05** | Productos más vendidos | **Media** | **2** | RF-05 | Módulo de análisis de ventas |
| **HI-CA-06** | Alertas de bajo inventario | **Alta** | **3** | RF-06 | Módulo de gestión de inventario |
| **HI-CA-07** | Configuración de visualización | **Media** | **2** | RF-04 | Módulo de configuración y preferencias |
| **HI-CA-08** | Actualización de datos | **Alta** | **3** | RF-07 | Módulo de carga y validación |

| **Total historias** | **Prioridad Alta** | **Prioridad Media** | **Total puntos** |
| --- | --- | --- | --- |
| **8** | **5 historias** | **3 historias** | **29 puntos** |

## **Orden de Implementación Sugerido**

Según la prioridad y las dependencias entre historias, se propone el siguiente orden de implementación:

| **Orden** | **Historia** | **Título** | **Puntos** | **Dependencia** |
| --- | --- | --- | --- | --- |
| **1°** | **HI-CA-01** | Carga de archivos | **3** | Ninguna — punto de entrada del sistema |
| **2°** | **HI-CA-02** | Validación y limpieza | **5** | Requiere HI-CA-01 completada |
| **3°** | **HI-CA-08** | Actualización de datos | **3** | Requiere HI-CA-01 y HI-CA-02 |
| **4°** | **HI-CA-06** | Alertas de inventario | **3** | Requiere datos cargados y limpios |
| **5°** | **HI-CA-03** | Predicción de ventas | **8** | Requiere HI-CA-01 y HI-CA-02 |
| **6°** | **HI-CA-04** | Reportes de ventas | **3** | Requiere datos cargados |
| **7°** | **HI-CA-05** | Productos más vendidos | **2** | Requiere datos cargados |
| **8°** | **HI-CA-07** | Configuración visual | **2** | Requiere HI-CA-04 completada |

# **3\. Conclusión**

Las ocho historias de usuario documentadas en este documento cubren de forma completa las necesidades funcionales de Mueblería López para su Sistema de Análisis y Predicción de Ventas. Las conclusiones principales son:

-   Cada historia sigue correctamente el formato estándar: Como \[rol humano\] / quiero \[funcionalidad\] / para \[beneficio de negocio\].
-   Todos los criterios de aceptación son verificables y medibles, con condiciones concretas (tiempos, cantidades, mensajes específicos).
-   Cada historia cuenta con al menos un escenario de prueba en formato Given/When/Then que puede usarse directamente en las pruebas de aceptación del sistema.
-   Las historias están vinculadas con los Requisitos Funcionales RF-01 a RF-07 del documento SRS (IEEE 830), garantizando trazabilidad completa.
-   La estimación total es de 29 puntos de historia, con 5 historias de prioridad Alta que deben completarse antes del primer despliegue funcional.
-   Se corrigieron dos errores del documento original: el actor no humano en HI-CA-02 y la historia duplicada HI-CA-07.

**Este documento constituye la base de acuerdo entre el administrador de Mueblería López y el equipo de desarrollo, y servirá como criterio de aceptación formal durante las pruebas del sistema.**