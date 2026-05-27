**ESPECIFICACIÓN DE REQUISITOS DE SOFTWARE**

*IEEE Std 830 – 1998*

**Sistema de Análisis y Predicción de Ventas**

Mueblería López — Bucaramanga, Colombia

![No hay ninguna descripción de la foto disponible.](./IEEE830_SRS_MubleriaLopez_v2_images/image-001.jpeg)

| **Versión** | 1.0 |
| --- | --- |
| **Fecha** | Marzo 2026 |
| **Estado** | Borrador — En revisión |
| **Estándar aplicado** | IEEE Std 830-1998 |
| **Metodología** | CRISP-DM |

# Historial de Revisiones

| **Versión** | **Fecha** | **Descripción** | **Autor** |
| --- | --- | --- | --- |
| 1.0 | Marzo 2026 | Versión inicial del documento SRS | Equipo de proyecto — Mueblería López |

Contenido

Historial de Revisiones 2

1\. Introducción 3

1.1 Propósito 3

1.2 Alcance del Sistema 3

1.3 Definiciones, Acrónimos y Abreviaturas 3

1.4 Referencias 4

1.5 Visión General del Documento 4

2\. Descripción General 6

2.1 Perspectiva del Producto 6

2.2 Funciones del Producto 6

2.3 Características de los Usuarios 7

2.4 Restricciones 7

2.5 Suposiciones y Dependencias 7

Suposiciones 7

Dependencias 8

3\. Requisitos Específicos 9

3.1 Requisitos Funcionales 9

RF-01: Carga de Archivos de Datos 9

RF-02: Validación y Limpieza de Datos 9

RF-03: Predicción de Ventas 10

RF-04: Visualización de Reportes y Gráficos 10

RF-05: Identificación de Productos Más Vendidos 11

RF-06: Alertas de Bajo Inventario 11

RF-07: Actualización de Datos 11

RF-08: Historial de Predicciones 12

3.2 Requisitos No Funcionales 12

Rendimiento 12

Usabilidad 13

Portabilidad 13

Mantenibilidad 13

3.3 Requisitos de Datos 13

3.4 Restricciones de Diseño 14

4\. Metodología de Desarrollo 16

5\. Apéndices 17

5.1 Diccionario de Datos Completo 17

5.2 Trazabilidad de Requisitos 18

5.3 Mejoras Futuras (v2.0) 18

6\. Conclusión 20

# 1\. Introducción

## 1.1 Propósito

El propósito de este documento es establecer de forma clara, completa y verificable los requisitos funcionales y no funcionales del Sistema de Análisis y Predicción de Ventas para Mueblería López, empresa pequeña ubicada en Bucaramanga, Colombia.

Este documento está elaborado bajo el estándar IEEE Std 830-1998 (Especificación de Requisitos de Software) y servirá como:

-   Guía de referencia para el equipo de desarrollo durante todas las fases del proyecto.
-   Base de acuerdo entre los interesados del negocio (administrador, empleados) y el equipo técnico.
-   Criterio de verificación y aceptación del sistema al finalizar su desarrollo.
-   Documento de entrada para la metodología CRISP-DM aplicada en el proyecto.

**⚠ Dataset de prueba:** Este SRS hace referencia al dataset público Furniture\_1.csv únicamente como conjunto de datos de prueba para el desarrollo y prototipado. Los requisitos de datos aplican de igual forma para cuando se utilicen los datos reales de la empresa.

## 1.2 Alcance del Sistema

El sistema se denomina: Sistema de Análisis y Predicción de Ventas para Mueblería López.

El sistema es una herramienta de escritorio orientada a la analítica de datos de ventas para una empresa pequeña. Su alcance funcional comprende:

-   Carga y validación de archivos de ventas en formato CSV o Excel.
-   Limpieza y preparación automática de los datos cargados.
-   Generación de predicciones básicas de ventas mediante modelos de Machine Learning.
-   Visualización de reportes y gráficos del comportamiento de ventas.
-   Identificación de los productos con mayor volumen de ventas.
-   Detección y alerta de niveles bajos de inventario.
-   Actualización periódica de los datos del sistema.

Fuera del alcance de esta versión (v1.0):

-   Procesamiento de datos en tiempo real.
-   Integración con sistemas de punto de venta (POS) externos.
-   Módulo de gestión de clientes o CRM.
-   Despliegue en la nube o acceso multidispositivo.

## 1.3 Definiciones, Acrónimos y Abreviaturas

| **Término** | **Definición** |
| --- | --- |
| **SRS** | Software Requirements Specification. Especificación de Requisitos de Software según IEEE 830. |
| **RF** | Requisito Funcional. Describe qué debe hacer el sistema. |
| **RNF** | Requisito No Funcional. Describe cómo debe comportarse el sistema (rendimiento, usabilidad, etc.). |
| **ML** | Machine Learning. Subcampo de la inteligencia artificial que permite aprender patrones desde datos históricos. |
| **CRISP-DM** | Cross-Industry Standard Process for Data Mining. Metodología de seis fases para proyectos de minería de datos. |
| **EDA** | Exploratory Data Analysis. Análisis Exploratorio de Datos; proceso de examinar estadísticas y distribuciones del dataset. |
| **CSV** | Comma-Separated Values. Formato de archivo de texto plano donde los valores están separados por comas. |
| **Regresión** | Técnica de Machine Learning para predecir valores numéricos continuos a partir de variables de entrada. |
| **KPI** | Key Performance Indicator. Indicador clave de desempeño para medir el progreso hacia un objetivo. |
| **Revenue** | Ingreso total generado por una venta. Puede ser negativo cuando el costo supera el precio de venta. |
| **Dataset de prueba** | Conjunto de datos público (Furniture_1.csv) utilizado para desarrollar y validar el sistema antes de usar datos reales. |

## 1.4 Referencias

| **Documento / Fuente** | **Descripción** |
| --- | --- |
| **IEEE Std 830-1998** | Estándar IEEE para la Especificación de Requisitos de Software. Base de este documento. |
| **CRISP-DM Reference Model** | Chapman et al. (2000). Metodología estándar para proyectos de minería de datos aplicada en este proyecto. |
| **Documento de Visión v1.0** | Documento de visión estratégica del sistema de análisis y predicción de ventas para Mueblería López. |
| **Historias de Usuario v1.0** | Documento con las historias de usuario HI-CA-01 a HI-CA-08 que definen las funcionalidades desde la perspectiva del usuario. |
| **CRISP-DM Fase 1 y Fase 2** | Documentos de comprensión del negocio y comprensión de los datos producidos durante la metodología CRISP-DM del proyecto. |
| **Furniture\_1.csv** | Dataset público de ventas de muebles utilizado como datos de prueba. 2.500 registros, 15 variables. Origen: dominio público (internet). |

## 1.5 Visión General del Documento

Este documento está organizado de acuerdo con la estructura recomendada por el estándar IEEE Std 830-1998:

| **Sección** | **Título** | **Contenido** |
| --- | --- | --- |
| **1** | **Introducción** | Propósito, alcance, definiciones, referencias y organización del documento. |
| **2** | **Descripción General** | Contexto del producto, funciones principales, tipos de usuario, restricciones y suposiciones. |
| **3** | **Requisitos Específicos** | Requisitos funcionales (RF), no funcionales (RNF), de datos y de diseño. |
| **4** | **Metodología de Desarrollo** | Descripción de las fases CRISP-DM aplicadas al proyecto. |
| **5** | **Apéndices** | Diccionario de datos completo y roadmap de mejoras futuras. |
| **6** | **Conclusión** | Resumen del documento y estado del proyecto. |

# 2\. Descripción General

## 2.1 Perspectiva del Producto

El Sistema de Análisis y Predicción de Ventas es una herramienta de escritorio independiente que no requiere integración con ningún sistema externo en su primera versión. Puede instalarse y ejecutarse en un computador de escritorio o portátil estándar con Python instalado.

El sistema recibe como entrada archivos de ventas en formato CSV o Excel, los procesa internamente y presenta los resultados mediante gráficos y reportes en pantalla. No depende de bases de datos externas ni de conexión permanente a internet.

Las tecnologías que conforman el stack técnico del sistema son:

| **Tecnología** | **Categoría** | **Uso en el Sistema** |
| --- | --- | --- |
| **Python 3.x** | Lenguaje principal | Desarrollo de todos los módulos del sistema |
| **Pandas / NumPy** | Manipulación de datos | Carga, limpieza y transformación del dataset |
| **Matplotlib / Seaborn** | Visualización | Generación de gráficos y reportes visuales |
| **Scikit-learn** | Machine Learning | Entrenamiento del modelo de predicción de ventas |
| **Power BI (opcional)** | Dashboard ejecutivo | Visualización avanzada para el administrador (fase futura) |

## 2.2 Funciones del Producto

El sistema realizará las siguientes funciones principales. Cada función está vinculada con los Requisitos Funcionales (RF) detallados en la Sección 3:

| **RF** | **Función** | **Descripción Resumida** |
| --- | --- | --- |
| **RF-01** | **Carga de datos** | Permite seleccionar y cargar archivos CSV o Excel al sistema |
| **RF-02** | **Validación y limpieza** | Detecta y corrige datos incorrectos, vacíos o inconsistentes |
| **RF-03** | **Predicción de ventas** | Genera predicciones básicas de ventas futuras con ML |
| **RF-04** | **Reportes y gráficos** | Visualiza tendencias, distribuciones y KPIs en pantalla |
| **RF-05** | **Productos más vendidos** | Genera ranking de productos por volumen de ventas |
| **RF-06** | **Alertas de inventario** | Detecta y notifica productos con stock por debajo del umbral |
| **RF-07** | **Actualización de datos** | Permite cargar nuevos archivos para reemplazar o ampliar los datos existentes |
| **RF-08** | **Historial de predicciones** | Guarda y muestra predicciones anteriores para comparación |

## 2.3 Características de los Usuarios

| **Perfil** | **Nivel Técnico** | **Frecuencia de Uso** | **Funciones Principales** |
| --- | --- | --- | --- |
| **Administrador / Dueño** | No técnico. Manejo básico de computador. | Diario o semanal | Cargar datos, consultar predicciones, revisar reportes, recibir alertas de inventario. |
| **Empleado / Vendedor** | Básico. Solo lectura del sistema. | Consulta puntual | Consultar productos más vendidos e inventario disponible. |
| **Analista de Datos** | Técnico avanzado. Python y ML. | Durante desarrollo y mantenimiento | Mantener el sistema, re-entrenar modelos, validar resultados. |

## 2.4 Restricciones

Las siguientes restricciones delimitan el diseño y la implementación del sistema:

| **ID** | **Tipo** | **Descripción** |
| --- | --- | --- |
| **RES-01** | Tecnológica | El sistema debe desarrollarse en Python como lenguaje principal. |
| **RES-02** | Datos | Solo se aceptan archivos en formato CSV o Excel como fuente de datos. |
| **RES-03** | Conectividad | El sistema no requiere ni depende de conexión permanente a internet. |
| **RES-04** | Tiempo real | El sistema NO opera en tiempo real; trabaja con datos históricos cargados manualmente. |
| **RES-05** | Presupuesto | Solo se usarán herramientas de código abierto (sin costo de licencia). |
| **RES-06** | Hardware | El sistema debe funcionar en un computador estándar, sin requerir GPU ni infraestructura especial. |
| **RES-07** | Versión | Esta versión (v1.0) es un prototipo funcional. No contempla alta disponibilidad ni redundancia. |

## 2.5 Suposiciones y Dependencias

### Suposiciones

-   Los datos de ventas serán exportados manualmente por el administrador y cargados al sistema en cada sesión de análisis.
-   La calidad y precisión de los resultados del sistema depende directamente de la calidad de los datos suministrados.
-   El personal recibirá una capacitación básica de 2 a 4 horas antes de comenzar a usar el sistema.
-   El dataset de prueba (Furniture\_1.csv) tiene la misma estructura que tendrán los datos reales de la empresa, o el sistema se adaptará al formato real en la etapa de despliegue.
-   La empresa mantendrá al menos un registro histórico mensual de ventas para alimentar el sistema.

### Dependencias

-   El sistema depende de que Python 3.x y las librerías Pandas, NumPy, Scikit-learn y Matplotlib estén instaladas en el equipo de uso.
-   La precisión del modelo de predicción depende del volumen y calidad del historial de ventas disponible.
-   Si la empresa cambia el formato de exportación de sus datos, se deberá actualizar el módulo de carga del sistema.

# 3\. Requisitos Específicos

## 3.1 Requisitos Funcionales

Cada requisito funcional se describe mediante una ficha que incluye identificador, historia de usuario relacionada, descripción, prioridad, precondición y postcondición.

### RF-01: Carga de Archivos de Datos

| **ID** | RF-01 |
| --- | --- |
| **Historia relacionada** | HI-CA-01 — Carga de datos |
| **Prioridad** | Alta |
| **Descripción** | El sistema debe permitir al usuario seleccionar y cargar un archivo de ventas en formato CSV o Excel (.xlsx) desde el sistema de archivos local. |
| **Precondición** | El usuario tiene un archivo de ventas disponible en su computador en formato CSV o Excel. |
| **Postcondición** | El archivo se carga correctamente y los datos quedan disponibles para análisis. Se muestra un resumen del número de registros y columnas cargadas. |
| **Criterio de aceptación 1** | El sistema acepta archivos .csv y .xlsx sin errores. |
| **Criterio de aceptación 2** | Si el archivo tiene un formato incorrecto, el sistema muestra un mensaje de error claro. |
| **Criterio de aceptación 3** | El tiempo de carga de un archivo de hasta 10.000 registros no supera los 10 segundos. |

### RF-02: Validación y Limpieza de Datos

| **ID** | RF-02 |
| --- | --- |
| **Historia relacionada** | HI-CA-02 — Limpieza de datos |
| **Prioridad** | Alta |
| **Descripción** | El sistema debe identificar automáticamente y reportar al usuario la presencia de valores nulos, registros duplicados, tipos de datos incorrectos y valores atípicos en el dataset cargado. |
| **Precondición** | Se ha cargado correctamente un archivo de datos (RF-01 completado). |
| **Postcondición** | El sistema muestra un reporte de calidad de datos y ofrece opciones para eliminar o corregir los registros con problemas identificados. |
| **Criterio de aceptación 1** | Detecta y reporta el número de valores nulos por columna. |
| **Criterio de aceptación 2** | Detecta y reporta filas duplicadas. |
| **Criterio de aceptación 3** | El usuario puede confirmar la limpieza y el sistema actualiza el dataset en memoria. |

### RF-03: Predicción de Ventas

| **ID** | RF-03 |
| --- | --- |
| **Historia relacionada** | HI-CA-03 — Predicción de ventas |
| **Prioridad** | Alta |
| **Descripción** | El sistema debe generar una predicción básica del volumen de ventas futuro (variable sales o revenue) utilizando un modelo de regresión entrenado con los datos históricos cargados. |
| **Precondición** | El dataset ha sido cargado y limpiado (RF-01 y RF-02 completados). El dataset contiene al menos 50 registros para entrenamiento. |
| **Postcondición** | El sistema muestra la predicción generada junto con un indicador de confiabilidad del modelo y un gráfico comparativo entre valores reales y predichos. |
| **Criterio de aceptación 1** | El sistema entrena un modelo de regresión con los datos disponibles. |
| **Criterio de aceptación 2** | Muestra la predicción de forma gráfica y numérica. |
| **Criterio de aceptación 3** | El resultado incluye un indicador de error del modelo (MAPE o R²) de forma comprensible. |
| **Criterio de aceptación 4** | El proceso de predicción no supera los 30 segundos en el equipo estándar. |

### RF-04: Visualización de Reportes y Gráficos

| **ID** | RF-04 |
| --- | --- |
| **Historia relacionada** | HI-CA-04 — Consulta de reportes / HI-CA-07 — Visualización de datos |
| **Prioridad** | Media |
| **Descripción** | El sistema debe generar y mostrar en pantalla reportes visuales del comportamiento de ventas, incluyendo gráficos de barras, líneas de tendencia y tablas de resumen por categoría, temporada y canal de venta. |
| **Precondición** | El dataset ha sido cargado correctamente (RF-01 completado). |
| **Postcondición** | Se muestran los gráficos seleccionados por el usuario con datos actualizados. Los gráficos son claros y comprensibles para usuarios no técnicos. |
| **Criterio de aceptación 1** | Los gráficos tienen títulos, etiquetas de ejes y leyendas claras. |
| **Criterio de aceptación 2** | El usuario puede filtrar los reportes por categoría, temporada o canal. |
| **Criterio de aceptación 3** | Un usuario sin conocimientos técnicos puede interpretar los resultados sin asistencia. |

### RF-05: Identificación de Productos Más Vendidos

| **ID** | RF-05 |
| --- | --- |
| **Historia relacionada** | HI-CA-05 — Productos más vendidos |
| **Prioridad** | Media |
| **Descripción** | El sistema debe calcular y mostrar un ranking de los productos con mayor volumen de ventas, ordenado de mayor a menor, con posibilidad de filtrar por temporada o canal de venta. |
| **Precondición** | El dataset ha sido cargado correctamente (RF-01 completado). |
| **Postcondición** | Se muestra una lista o tabla ordenada con los productos más vendidos, indicando categoría, unidades vendidas e ingreso generado. |
| **Criterio de aceptación 1** | El ranking se actualiza automáticamente al cargar nuevos datos. |
| **Criterio de aceptación 2** | Se puede filtrar por temporada (Spring, Summer, Fall, Winter). |
| **Criterio de aceptación 3** | Se muestra al menos el top 10 de productos o categorías más vendidas. |

### RF-06: Alertas de Bajo Inventario

| **ID** | RF-06 |
| --- | --- |
| **Historia relacionada** | HI-CA-06 — Alerta de inventario |
| **Prioridad** | Alta |
| **Descripción** | El sistema debe detectar automáticamente los productos cuyo nivel de inventario esté por debajo de un umbral configurable (valor por defecto: 20 unidades) y generar una alerta visible para el usuario. |
| **Precondición** | El dataset cargado incluye la variable inventory con valores numéricos. |
| **Postcondición** | El sistema muestra una lista de productos en riesgo de quiebre de stock con su categoría, nivel actual de inventario y sugerencia de reposición. |
| **Criterio de aceptación 1** | El umbral de alerta es configurable por el usuario. |
| **Criterio de aceptación 2** | Las alertas se destacan visualmente (color rojo o indicador de advertencia). |
| **Criterio de aceptación 3** | La lista de alertas puede exportarse o imprimirse. |

### RF-07: Actualización de Datos

| **ID** | RF-07 |
| --- | --- |
| **Historia relacionada** | HI-CA-08 — Actualización de datos |
| **Prioridad** | Alta |
| **Descripción** | El sistema debe permitir al usuario cargar un nuevo archivo de datos para reemplazar o ampliar el dataset actualmente cargado, manteniendo la consistencia de los registros anteriores. |
| **Precondición** | El usuario dispone de un nuevo archivo de ventas en el formato aceptado. |
| **Postcondición** | El sistema actualiza el dataset en memoria. Se muestra un resumen de los registros nuevos agregados o reemplazados. Los reportes y predicciones se actualizan con los nuevos datos. |
| **Criterio de aceptación 1** | El sistema permite elegir entre 'reemplazar todo' o 'agregar registros nuevos'. |
| **Criterio de aceptación 2** | Si el nuevo archivo tiene columnas distintas al esperado, el sistema notifica el problema. |
| **Criterio de aceptación 3** | El historial de datos anteriores puede conservarse opcionalmente. |

### RF-08: Historial de Predicciones

| **ID** | RF-08 |
| --- | --- |
| **Historia relacionada** | HI-CA-03 — Predicción de ventas (extensión) |
| **Prioridad** | Baja |
| **Descripción** | El sistema debe guardar un registro de las predicciones generadas anteriormente (fecha, parámetros usados, resultado) para que el usuario pueda consultarlas y compararlas con los resultados reales. |
| **Precondición** | Se han generado al menos dos predicciones previas (RF-03 ejecutado más de una vez). |
| **Postcondición** | Se muestra una tabla con el historial de predicciones ordenadas por fecha, con opción de comparar visualmente los resultados. |
| **Criterio de aceptación 1** | El historial persiste entre sesiones del sistema. |
| **Criterio de aceptación 2** | El usuario puede eliminar entradas del historial. |

## 3.2 Requisitos No Funcionales

Los requisitos no funcionales definen las características de calidad que debe cumplir el sistema. Se identifican con el prefijo RNF:

### Rendimiento

| **ID** | **Requisito** | **Condición de Medición** |
| --- | --- | --- |
| **RNF-01** | El sistema debe generar una predicción en menos de 30 segundos. | Dataset de 2.500 registros en computador estándar. |
| **RNF-02** | La carga de un archivo de datos no debe superar los 10 segundos. | Archivo CSV de hasta 10.000 registros. |
| **RNF-03** | Los reportes y gráficos deben renderizarse en menos de 5 segundos. | Dataset de hasta 10.000 registros. |

### Usabilidad

| **ID** | **Requisito** | **Criterio de Verificación** |
| --- | --- | --- |
| **RNF-04** | La interfaz debe ser usable por el administrador sin conocimientos técnicos tras una capacitación de máximo 4 horas. | Prueba de usabilidad con el administrador real. |
| **RNF-05** | Los mensajes de error deben ser descriptivos y orientados al usuario, sin mostrar código técnico. | Revisión de todos los mensajes de error del sistema. |
| **RNF-06** | Los gráficos generados deben incluir títulos, etiquetas de ejes y leyendas en español. | Inspección visual de todos los gráficos. |

### Portabilidad

| **ID** | **Requisito** | **Criterio de Verificación** |
| --- | --- | --- |
| **RNF-07** | El sistema debe ejecutarse en Windows 10/11, macOS 12+ y Ubuntu 20.04+ con Python 3.8 o superior. | Prueba de instalación y ejecución en los tres sistemas operativos. |
| **RNF-08** | La instalación de dependencias debe realizarse con un único comando (pip install -r requirements.txt). | Verificación del proceso de instalación desde cero. |

### Mantenibilidad

| **ID** | **Requisito** | **Criterio de Verificación** |
| --- | --- | --- |
| **RNF-09** | El código debe estar modularizado: un módulo independiente para carga, limpieza, modelado, visualización y alertas. | Revisión de la estructura del código fuente. |
| **RNF-10** | El modelo de predicción puede re-entrenarse con nuevos datos sin modificar el código fuente. | Prueba de re-entrenamiento con un dataset diferente. |
| **RNF-11** | El sistema debe incluir un archivo README con instrucciones de instalación y uso básico. | Verificación de la existencia y completitud del README. |

## 3.3 Requisitos de Datos

El sistema debe ser capaz de procesar archivos de datos que contengan las siguientes variables. Las variables marcadas como Requeridas son obligatorias para el funcionamiento de los módulos principales; las Opcionales amplían las capacidades analíticas del sistema:

| **Variable** | **Tipo** | **Requerida** | **Usado en** | **Descripción y Reglas de Validación** |
| --- | --- | --- | --- | --- |
| **price** | Float | **Sí** | RF-03,04 | Precio de venta unitario. Debe ser &gt; 0. |
| **cost** | Float | **Sí** | RF-03,04 | Costo unitario. Debe ser &gt; 0 y ≤ price. |
| **sales** | Integer | **Sí** | RF-03,04,05 | Unidades vendidas. Debe ser ≥ 0. |
| **profit\_margin** | Float (%) | **Sí** | RF-03,04 | Porcentaje de margen. Debe estar entre 0% y 100%. |
| **inventory** | Integer | **Sí** | RF-06 | Stock disponible. Debe ser ≥ 0. Si = 0 se activa alerta inmediata. |
| **revenue** | Float | **Sí** | RF-03,04 | Ingreso total. Puede ser negativo (venta con pérdida). No se descarta. |
| **category** | String | **Sí** | RF-04,05 | Tipo de mueble. Valores esperados: Bed, Chair, Desk, Sofa, Table. |
| **season** | String | **Sí** | RF-03,04 | Temporada. Valores esperados: Spring, Summer, Fall, Winter. |
| **store\_type** | String | **Sí** | RF-04,05 | Canal de venta. Valores esperados: Online, Retail. |
| **discount\_percentage** | Float (%) | **Opcional** | RF-04 | Descuento aplicado. Rango esperado: 0% a 30%. |
| **delivery\_days** | Integer | **Opcional** | RF-04 | Días de entrega. Debe ser ≥ 1. |
| **material** | String | **Opcional** | RF-04 | Material del producto. Sin restricción de valores fija. |
| **color** | String | **Opcional** | RF-04 | Color del producto. Sin restricción de valores fija. |
| **location** | String | **Opcional** | RF-04 | Zona de venta. Valores esperados: Rural, Suburban, Urban. |
| **brand** | String | **Opcional** | RF-04,05 | Marca del producto. Sin restricción de valores fija. |

**ℹ Nota:** Las variables con nombres distintos en el archivo real de la empresa podrán ser mapeadas a los nombres estándar mediante la configuración del módulo de carga del sistema.

## 3.4 Restricciones de Diseño

| **ID** | **Categoría** | **Restricción** |
| --- | --- | --- |
| **RD-01** | Arquitectura | El sistema debe tener arquitectura modular con separación clara entre: módulo de carga, limpieza, modelado, visualización y alertas. |
| **RD-02** | Interfaz | La interfaz debe ser simple e intuitiva. No se permite el uso de terminología técnica en pantallas de usuario final. |
| **RD-03** | Gráficos | Se usarán gráficos estándar comprensibles: barras, líneas, torta. Sin visualizaciones complejas en la v1.0. |
| **RD-04** | Código | El código fuente debe estar comentado en español. Debe seguir convenciones PEP 8 de Python. |
| **RD-05** | Modelo ML | El modelo de predicción debe poder re-entrenarse con nuevos datos sin reescribir el código fuente. |
| **RD-06** | Internacionalización | La interfaz, mensajes y etiquetas de gráficos deben estar en español. |

# 4\. Metodología de Desarrollo

El proyecto utiliza la metodología CRISP-DM (Cross-Industry Standard Process for Data Mining) como marco de desarrollo. CRISP-DM es un proceso iterativo de seis fases que guía el desarrollo de proyectos de análisis de datos desde la comprensión del negocio hasta el despliegue del sistema.

| **#** | **Fase CRISP-DM** | **Actividades del Proyecto** | **Estado / Entregable** |
| --- | --- | --- | --- |
| **1** | **Comprensión del Negocio** | Definición de objetivos, evaluación de la situación, identificación de riesgos y plan del proyecto. | **✔ Completada** |
| **2** | **Comprensión de los Datos** | Análisis Exploratorio de Datos (EDA): estadísticas, distribuciones, correlaciones, calidad de datos. | **✔ Completada** |
| **3** | **Preparación de Datos** | Limpieza, codificación de variables categóricas (One-Hot Encoding), normalización, feature engineering. | **En progreso** |
| **4** | **Modelado** | Selección de algoritmos, entrenamiento de modelos de regresión y clasificación, ajuste de hiperparámetros. | **Pendiente** |
| **5** | **Evaluación** | Validación de resultados contra criterios del negocio, revisión con el administrador, ajustes finales. | **Pendiente** |
| **6** | **Despliegue** | Integración al sistema web, generación de reportes automáticos, capacitación del usuario, documentación final. | **Pendiente** |

La naturaleza iterativa de CRISP-DM permite regresar a fases anteriores cuando se descubren nuevos hallazgos. Por ejemplo, si durante el Modelado (Fase 4) se detecta que una variable requiere transformación adicional, se puede regresar a la Preparación de Datos (Fase 3) sin necesidad de reiniciar el proyecto.

# 5\. Apéndices

## 5.1 Diccionario de Datos Completo

El siguiente diccionario de datos describe en detalle las 15 variables del dataset de prueba (Furniture\_1.csv). Este diccionario sirve como referencia para la estructura que deben tener los datos reales de la empresa cuando se incorporen al sistema.

| **Variable** | **Tipo** | **Rango** | **Ejemplo** | **Descripción Completa** |
| --- | --- | --- | --- | --- |
| **price** | Float | 50.70 – 499.87 | 274.50 | Precio de venta unitario del producto en USD. No incluye descuentos aplicados. |
| **cost** | Float | 26.51 – 447.02 | 191.93 | Costo de adquisición o producción unitario del producto. Siempre positivo. |
| **sales** | Integer | 1 – 49 | 25 | Cantidad de unidades vendidas en la transacción registrada. |
| **profit\_margin** | Float (%) | 10.02 – 50.00 | 30.21% | Porcentaje del precio de venta que representa la ganancia. Calculado como (price – cost) / price × 100. |
| **inventory** | Integer | 0 – 199 | 97 | Número de unidades disponibles en stock al momento del registro. Valor 0 indica quiebre de stock. |
| **discount\_percentage** | Float (%) | 0.01 – 29.99 | 14.95% | Porcentaje de descuento aplicado sobre el precio de venta. Puede ser 0 si no hay descuento. |
| **delivery\_days** | Integer | 1 – 9 | 5 | Número de días hábiles desde la venta hasta la entrega al cliente. |
| **category** | String | 5 valores | Table | Tipo de mueble. Valores posibles: Bed (cama), Chair (silla), Desk (escritorio), Sofa (sofá), Table (mesa). |
| **material** | String | 5 valores | Wood | Material principal del producto. Valores: Fabric (tela), Glass (vidrio), Metal, Plastic (plástico), Wood (madera). |
| **color** | String | 6 valores | Black | Color del producto. Valores: Black, Blue, Brown, Green, Red, White. |
| **location** | String | 3 valores | Urban | Zona geográfica de venta. Valores: Rural, Suburban (suburbana), Urban (urbana). |
| **season** | String | 4 valores | Spring | Temporada en la que se realizó la venta. Valores: Spring (primavera), Summer (verano), Fall (otoño), Winter (invierno). |
| **store\_type** | String | 2 valores | Online | Canal de venta utilizado. Valores: Online (tienda en línea), Retail (tienda física). |
| **brand** | String | 4 valores | BrandA | Marca del producto. Valores en el dataset de prueba: BrandA, BrandB, BrandC, BrandD. En datos reales se usarán las marcas de la empresa. |
| **revenue** | Float | -14,214 / +32,922 | 5,926.85 | Ingreso total generado por la transacción. Fórmula: (price × sales) – (cost × sales) – descuentos aplicados. Puede ser negativo cuando el volumen de ventas es muy bajo (ver Fase 2 del CRISP-DM). |

## 5.2 Trazabilidad de Requisitos

La siguiente matriz vincula cada requisito funcional con la historia de usuario que lo origina y el objetivo de negocio que satisface:

| **RF** | **Historia de Usuario** | **Objetivo de Negocio** | **Módulo del Sistema** |
| --- | --- | --- | --- |
| **RF-01** | HI-CA-01 — Carga de datos | OE-01 | Módulo de carga y validación |
| **RF-02** | HI-CA-02 — Limpieza de datos | OE-02 | Módulo de preparación de datos |
| **RF-03** | HI-CA-03 — Predicción de ventas | OE-03 | Módulo de modelado y predicción |
| **RF-04** | HI-CA-04, HI-CA-07 — Reportes y visualización | OE-04 | Módulo de visualización y reportes |
| **RF-05** | HI-CA-05 — Productos más vendidos | OE-05 | Módulo de análisis de ventas |
| **RF-06** | HI-CA-06 — Alerta de inventario | OE-06 | Módulo de gestión de inventario |
| **RF-07** | HI-CA-08 — Actualización de datos | OE-07 | Módulo de carga y validación |
| **RF-08** | HI-CA-03 (extensión) | OE-03, OE-04 | Módulo de historial y seguimiento |

## 5.3 Mejoras Futuras (v2.0)

Las siguientes funcionalidades quedan fuera del alcance de la versión 1.0 y se contemplan para versiones futuras del sistema:

| **ID** | **Mejora** | **Beneficio Esperado** |
| --- | --- | --- |
| **MF-01** | Automatización de carga de datos | Conexión directa con el software de ventas o sistema de caja de la empresa, eliminando la carga manual. |
| **MF-02** | Dashboard interactivo avanzado (Power BI) | Visualización ejecutiva con filtros dinámicos, KPIs y comparativas año a año. |
| **MF-03** | Despliegue en la nube / acceso web | Acceso al sistema desde cualquier dispositivo, con sincronización automática de datos. |
| **MF-04** | Modelos de ML más avanzados (XGBoost, LSTM) | Mayor precisión en predicciones, especialmente para patrones estacionales complejos. |
| **MF-05** | Módulo de gestión de clientes (CRM básico) | Identificar clientes de alto valor y personalizar estrategias de venta. |
| **MF-06** | Notificaciones automáticas (email/WhatsApp) | Envío de alertas de inventario y reportes semanales automáticos al administrador. |

# 6\. Conclusión

Este documento de Especificación de Requisitos de Software (SRS), elaborado bajo el estándar IEEE Std 830-1998, establece de forma clara y verificable los requisitos del Sistema de Análisis y Predicción de Ventas para Mueblería López. Las principales conclusiones son:

-   Se definen 8 requisitos funcionales (RF-01 a RF-08), cada uno con su historia de usuario relacionada, precondición, postcondición y criterios de aceptación concretos.
-   Se definen 11 requisitos no funcionales (RNF-01 a RNF-11) que cubren rendimiento, usabilidad, portabilidad y mantenibilidad, con criterios de medición objetivos.
-   El diccionario de datos completo documenta las 15 variables del dataset, distinguiendo entre variables requeridas y opcionales, con reglas de validación para cada una.
-   La matriz de trazabilidad garantiza que cada requisito funcional está respaldado por al menos una historia de usuario y un objetivo de negocio.
-   El sistema está diseñado para funcionar igualmente con el dataset de prueba actual (Furniture\_1.csv) y con los datos reales de la empresa, facilitando la transición a producción.

**El SRS establece una base sólida para el desarrollo de las Fases 3 a 6 de CRISP-DM: Preparación de Datos, Modelado, Evaluación y Despliegue, asegurando que el sistema desarrollado cumpla con las necesidades reales de Mueblería López.**