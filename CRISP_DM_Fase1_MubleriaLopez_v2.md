**CRISP-DM**

**FASE 1: COMPRENSIÓN DEL NEGOCIO**

*Business Understanding*

**Sistema de Análisis y Predicción de Ventas**

Mueblería López — Bucaramanga

Versión 1.0 | Marzo 2026

  

# **Nota Importante sobre los Datos Utilizados**

El presente documento corresponde a la Fase 1 de CRISP-DM del proyecto de Sistema de Análisis y Predicción de Ventas para Mueblería López. A lo largo de este documento y de las fases siguientes del proyecto, se hace referencia a un conjunto de datos (dataset) de ventas de muebles.

**⚠ Aclaración sobre el dataset:** El archivo ***Furniture\_1.csv*** utilizado en este proyecto es un dataset de dominio público obtenido de internet, empleado exclusivamente con fines de prueba, validación del sistema y prototipado del modelo. Este conjunto de datos NO corresponde a información real de Mueblería López.

La intención del proyecto es que, una vez el sistema esté desarrollado y probado con este dataset de ejemplo, funcione de la misma forma con los datos reales de la empresa. Para ello, Mueblería López deberá exportar su información histórica de ventas en formato CSV o Excel, respetando la misma estructura de columnas del dataset de prueba, o adaptando el sistema para que reconozca el formato de sus propios datos.

Esta decisión de usar datos públicos en la fase de desarrollo es una práctica estándar en proyectos de minería de datos, ya que permite construir y validar el sistema antes de involucrar datos sensibles del negocio.

# **1\. Determinación de los Objetivos del Negocio**

## **1.1 Contexto y Antecedentes**

Mueblería López es una empresa familiar de tamaño pequeño ubicada en Bucaramanga, Santander, dedicada a la comercialización de muebles para el hogar. Actualmente, la toma de decisiones —tanto de inventario como de ventas— se basa principalmente en la experiencia y el criterio del administrador, sin el respaldo de análisis de datos formales.

Esta situación genera ineficiencias que se traducen en pérdidas económicas y oportunidades de venta desaprovechadas. La empresa reconoce la necesidad de adoptar una herramienta sencilla que le permita analizar su información histórica y tomar decisiones más informadas, sin requerir conocimientos técnicos avanzados ni infraestructura costosa.

## **1.2 Problema del Negocio**

La empresa presenta los siguientes problemas operativos identificados:

| **Problema** | **Consecuencia para el Negocio** |
| --- | --- |
| Exceso de inventario en productos de baja rotación | Capital inmovilizado, mayores costos de almacenamiento |
| Falta de stock en temporadas de alta demanda | Pérdida de ventas y clientes insatisfechos |
| Decisiones basadas en intuición y no en datos | Alta incertidumbre, riesgo de errores costosos |
| Dificultad para identificar productos más vendidos | Abastecimiento sin priorización adecuada |
| Descuentos aplicados sin análisis previo | Reducción del margen de ganancia sin justificación |

## **1.3 Objetivo General del Negocio**

Desarrollar un sistema de análisis y predicción de ventas que permita mejorar la toma de decisiones en Mueblería López mediante el uso de datos históricos, de forma simple, práctica y accesible para una empresa pequeña.

## **1.4 Objetivos Específicos del Negocio**

Los objetivos específicos que se buscan alcanzar con el sistema son:

| **ID** | **Objetivo Específico** | **Historia de Usuario Relacionada** |
| --- | --- | --- |
| **OE-01** | Permitir la carga de datos desde archivos CSV o Excel | HI-CA-01 – Carga de datos |
| **OE-02** | Limpiar y preparar los datos de forma automática | HI-CA-02 – Limpieza de datos |
| **OE-03** | Generar predicciones básicas de ventas | HI-CA-03 – Predicción de ventas |
| **OE-04** | Visualizar reportes y gráficos de ventas | HI-CA-04, HI-CA-07 – Reportes y visualización |
| **OE-05** | Identificar los productos más vendidos | HI-CA-05 – Productos más vendidos |
| **OE-06** | Detectar y alertar sobre niveles bajos de inventario | HI-CA-06 – Alerta de inventario |
| **OE-07** | Mantener los datos actualizados mediante nuevas cargas | HI-CA-08 – Actualización de datos |

## **1.5 Criterios de Éxito del Negocio**

El proyecto se considerará exitoso desde la perspectiva del negocio cuando se cumplan las siguientes condiciones. Se han definido criterios prácticos y alcanzables, acordes al tamaño de una empresa pequeña, sin requerir métricas estadísticas complejas:

-   El administrador puede cargar un archivo de ventas y obtener resultados sin asistencia técnica.
-   El sistema muestra los productos con mayor y menor rotación de forma clara.
-   Las alertas de bajo inventario permiten anticipar reposiciones antes de que ocurra un quiebre de stock.
-   Las predicciones de ventas son coherentes con el comportamiento histórico observado por el administrador.
-   El tiempo de procesamiento de una consulta no supera los 30 segundos.
-   El personal de la empresa puede usar el sistema tras una capacitación de 2 a 4 horas.

# **2\. Evaluación de la Situación**

## **2.1 Inventario de Recursos**

### **2.1.1 Recursos de Datos**

Para el desarrollo y prueba del sistema se utiliza el siguiente dataset:

| **Dataset** | **Origen** | **Registros** | **Propósito en el Proyecto** |
| --- | --- | --- | --- |
| **Furniture\_1.csv** | Público / Internet | 2.500 | Pruebas, prototipado y validación del sistema. NO son datos reales de Mueblería López. |
| **Dataset real de la empresa (futuro)** | Mueblería López | Por definir | Fuente de datos definitiva una vez el sistema esté validado y listo para producción. |

El dataset de prueba cuenta con las siguientes 15 variables, las cuales servirán como referencia para definir la estructura que deberán tener los datos reales de la empresa:

| **Variable** | **Tipo de Dato** | **Descripción** |
| --- | --- | --- |
| price | Numérico | Precio de venta unitario del producto |
| cost | Numérico | Costo unitario del producto |
| sales | Entero | Cantidad de unidades vendidas |
| profit_margin | Numérico (%) | Porcentaje de margen de ganancia por unidad |
| inventory | Entero | Unidades disponibles en inventario |
| discount_percentage | Numérico (%) | Porcentaje de descuento aplicado |
| delivery_days | Entero | Días necesarios para entregar el producto |
| category | Categórico | Tipo de mueble: Bed, Chair, Desk, Sofa, Table |
| material | Categórico | Material del producto: Fabric, Glass, Metal, Plastic, Wood |
| color | Categórico | Color del producto |
| location | Categórico | Zona de venta: Rural, Suburban, Urban |
| season | Categórico | Temporada: Spring, Summer, Fall, Winter |
| store_type | Categórico | Canal de venta: Online, Retail |
| brand | Categórico | Marca del producto: BrandA, BrandB, BrandC, BrandD |
| revenue | Numérico | Ingreso total generado. Puede presentar valores negativos (ventas con pérdida por descuentos elevados) |

**⚠ Nota:** Cuando la empresa entregue sus datos reales, estos deberán adaptarse a esta estructura de columnas, o el sistema deberá configurarse para mapear las columnas del archivo real a las variables del modelo.

### **2.1.2 Recursos Humanos**

| **Rol** | **Perfil** | **Función en el Proyecto** |
| --- | --- | --- |
| Administrador / Dueño | No requiere conocimientos técnicos | Define objetivos, valida resultados y es el usuario principal del sistema |
| Empleado / Vendedor | Uso básico del sistema | Consulta reportes de productos e inventario |
| Analista de Datos | Conocimiento técnico en Python y ML | Desarrolla, entrena y mantiene los modelos del sistema |
| Base de Datos / Servidor | Actor no humano | Almacena los datos y ejecuta los procesos automáticos |

### **2.1.3 Recursos Tecnológicos**

-   Python 3.x — lenguaje principal del sistema.
-   Pandas y NumPy — carga, limpieza y transformación de datos.
-   Matplotlib / Seaborn — generación de gráficos y visualizaciones.
-   Scikit-learn — entrenamiento del modelo de predicción básico.
-   Power BI (opcional) — dashboard ejecutivo para el administrador.
-   Computador de escritorio o portátil estándar — sin requerimientos especiales de hardware.

## **2.2 Requisitos, Supuestos y Restricciones**

### **2.2.1 Requisitos del Sistema**

-   El sistema debe ser sencillo de usar, sin necesidad de conocimientos técnicos por parte del administrador.
-   Debe procesar una consulta o predicción en menos de 30 segundos.
-   No requiere conexión permanente a internet para su funcionamiento.
-   Debe funcionar correctamente con archivos CSV o Excel como fuente de datos.
-   Debe ser compatible con el dataset de prueba actual y, en el futuro, con los datos reales de la empresa.

### **2.2.2 Supuestos**

-   Los datos serán cargados manualmente por el administrador al inicio de cada sesión de análisis.
-   La calidad y precisión de los resultados del sistema depende directamente de la calidad de los datos suministrados.
-   Cuando se use el dataset real de la empresa, este tendrá una estructura similar o adaptable a la del dataset de prueba.
-   El personal recibirá una capacitación básica antes de comenzar a usar el sistema.

### **2.2.3 Restricciones**

-   El sistema no trabaja en tiempo real; opera sobre datos históricos cargados manualmente.
-   Solo se utilizarán herramientas de código abierto (sin costos de licencia).
-   No se requiere ni se contempla infraestructura de nube en esta primera versión.
-   La primera versión del sistema es un prototipo funcional; las mejoras se aplicarán de forma iterativa.

## **2.3 Riesgos y Planes de Contingencia**

| **Riesgo** | **Probabilidad** | **Impacto** | **Plan de Contingencia** |
| --- | --- | --- | --- |
| Datos de entrada con errores o valores faltantes | Alta | Alto | Implementar validaciones automáticas en la carga y limpieza (Fase 3) |
| El dataset real de la empresa tiene una estructura diferente al dataset de prueba | Media | Medio | Diseñar el sistema con un módulo de mapeo flexible de columnas |
| Baja adopción del sistema por parte del personal | Media | Medio | Diseñar una interfaz simple e intuitiva; capacitar al personal antes del despliegue |
| Predicciones poco precisas por volumen insuficiente de datos reales | Media | Alto | Usar modelos simples (regresión lineal) como base; mejorar el modelo a medida que crezca el dataset |
| Presencia de revenue negativo en los datos (detectado en dataset de prueba) | Confirmada | Bajo | Investigar en Fase 2 y tratar como caso especial durante la limpieza de datos |

## **2.4 Análisis de Costos y Beneficios**

### **2.4.1 Costos Estimados**

-   Herramientas de software: $0 (Python y librerías de código abierto).
-   Hardware: $0 (se utilizan los equipos existentes de la empresa).
-   Tiempo de desarrollo: aproximadamente 8 semanas de trabajo del analista.
-   Capacitación del personal: 2 a 4 horas de formación básica.

### **2.4.2 Beneficios Esperados**

-   Mejor control del inventario, reduciendo tanto el exceso como los quiebres de stock.
-   Reducción de pérdidas por descuentos aplicados sin análisis.
-   Identificación oportuna de los productos con mayor demanda por temporada.
-   Toma de decisiones más informada y menos dependiente de la intuición.
-   Mayor organización y visibilidad de la información de ventas.

# **3\. Objetivos de Minería de Datos**

A partir de los objetivos del negocio, se definen las siguientes metas técnicas que el sistema debe alcanzar mediante análisis de datos y modelos de machine learning:

| **ID** | **Objetivo de MD** | **Descripción Técnica** | **Objetivo del Negocio** |
| --- | --- | --- | --- |
| **MD-01** | Predicción de ventas | Entrenar un modelo de regresión para predecir el volumen de ventas futuro con base en variables históricas (temporada, categoría, precio, descuento). | OE-03 |
| **MD-02** | Análisis de productos más vendidos | Identificar mediante análisis descriptivo y ranking las combinaciones de producto, temporada y canal con mayor volumen de ventas. | OE-05 |
| **MD-03** | Detección de bajo inventario | Diseñar reglas de negocio que detecten automáticamente productos cuyo nivel de inventario esté por debajo de un umbral de riesgo. | OE-06 |
| **MD-04** | Análisis del impacto del descuento | Explorar la relación entre el porcentaje de descuento y el margen de ganancia, para identificar rangos de descuento que afectan negativamente la rentabilidad. | OE-03, OE-04 |
| **MD-05** | Visualización de tendencias | Generar gráficos claros de comportamiento de ventas por categoría, temporada y canal para facilitar la interpretación por parte del administrador. | OE-04, OE-07 |

## **3.1 Técnicas de Análisis a Utilizar**

-   Análisis Exploratorio de Datos (EDA): estadísticas descriptivas, distribuciones y correlaciones.
-   Regresión lineal simple y múltiple: para la predicción básica de ventas e ingresos.
-   Árboles de decisión (opcional): para clasificación de productos según rentabilidad.
-   Visualización de datos: gráficos de barras, líneas de tendencia y tablas de resumen.
-   Reglas de negocio: para detección de inventario bajo y generación de alertas.

## **3.2 Criterios de Éxito Técnico**

Dado que el proyecto está orientado a una empresa pequeña sin experiencia previa en análisis de datos, los criterios de éxito técnico se definen en términos prácticos y comprensibles:

| **ID** | **Objetivo de MD** | **Criterio de Éxito** |
| --- | --- | --- |
| **CE-01** | Predicción de ventas (MD-01) | Las predicciones generadas son coherentes con las tendencias históricas y el administrador las considera útiles para planificar. |
| **CE-02** | Productos más vendidos (MD-02) | El ranking de productos coincide con la percepción del administrador sobre los artículos de mayor salida. |
| **CE-03** | Bajo inventario (MD-03) | Las alertas identifican correctamente los productos que el administrador sabe que tienen bajo stock. |
| **CE-04** | Impacto descuentos (MD-04) | El análisis muestra claramente qué rangos de descuento generan pérdidas de margen. |
| **CE-05** | Visualización (MD-05) | Los gráficos son comprensibles para el administrador sin necesidad de explicación adicional. |

# **4\. Plan del Proyecto**

El proyecto se desarrollará siguiendo la metodología CRISP-DM en sus seis fases. Dado que se trata de un prototipo para una empresa pequeña, el proceso será iterativo: una vez el sistema sea validado con el dataset de prueba, se repetirán las fases de preparación de datos y modelado con los datos reales de la empresa.

## **4.1 Fases del Proyecto**

| **#** | **Fase** | **Actividades Principales** | **Entregable** | **Duración** |
| --- | --- | --- | --- | --- |
| **1** | Comprensión del Negocio ✔ (este documento) | Definir objetivos, evaluar situación, planificar | Documento Fase 1 | Semana 1 |
| **2** | Comprensión de los Datos | Explorar el dataset, analizar calidad, detectar anomalías (EDA) | Reporte EDA | Semanas 2–3 |
| **3** | Preparación de Datos | Limpiar, transformar y codificar variables | Dataset limpio | Semanas 3–4 |
| **4** | Modelado | Seleccionar y entrenar modelos de predicción | Modelos entrenados | Semanas 5–6 |
| **5** | Evaluación | Validar resultados con criterios del negocio | Reporte de evaluación | Semana 7 |
| **6** | Despliegue | Integrar al sistema web, entregar al usuario final | Sistema operativo | Semana 8 |

## **4.2 Cronograma General**

| **Fase** | **S1** | **S2** | **S3** | **S4** | **S5** | **S6** | **S7** | **S8** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 — Comprensión del negocio | ✔ |  |  |  |  |  |  |  |
| 2 — Comprensión de los datos (EDA) |  | ✔ | ✔ |  |  |  |  |  |
| 3 — Preparación de datos |  |  | ✔ | ✔ |  |  |  |  |
| 4 — Modelado |  |  |  | ✔ | ✔ | ✔ |  |  |
| 5 — Evaluación |  |  |  |  |  | ✔ | ✔ |  |
| 6 — Despliegue |  |  |  |  |  |  | ✔ | ✔ |

## **4.3 Transición a Datos Reales**

Una vez el sistema esté probado y validado con el dataset de ejemplo, la transición a los datos reales de Mueblería López seguirá estos pasos:

| **Paso** | **Actividad** | **Descripción** |
| --- | --- | --- |
| **1** | Exportar datos reales | La empresa exporta su historial de ventas desde su sistema actual (Excel, software de caja, etc.) en formato CSV. |
| **2** | Revisar estructura | El analista compara las columnas del archivo real con las del dataset de prueba e identifica correspondencias. |
| **3** | Adaptar el sistema | Si hay diferencias en nombres o tipos de columnas, se ajusta el módulo de carga del sistema para reconocer el nuevo formato. |
| **4** | Repetir Fases 2 y 3 | Se realiza nuevamente el EDA y la preparación de datos con la información real para validar la calidad. |
| **5** | Re-entrenar el modelo | El modelo de predicción se vuelve a entrenar con los datos reales de la empresa para obtener resultados relevantes. |

# **5\. Conclusiones de la Fase 1**

La primera fase de CRISP-DM — Comprensión del Negocio — permite establecer con claridad el punto de partida del proyecto y la dirección hacia la cual debe avanzar el sistema. Las principales conclusiones son:

-   El problema central de Mueblería López es la gestión ineficiente del inventario y la toma de decisiones basada en intuición, lo cual impacta directamente la rentabilidad del negocio.
-   El sistema a desarrollar es una solución práctica y accesible para una empresa pequeña, con enfoque en simplicidad de uso y resultados comprensibles para el administrador.
-   El dataset de prueba (Furniture\_1.csv, dominio público) es adecuado para desarrollar y validar el prototipo. El sistema está diseñado para funcionar de la misma forma cuando se alimenten los datos reales de la empresa.
-   Todas las funcionalidades del sistema (carga, limpieza, predicción, reportes, alertas) están directamente respaldadas por las Historias de Usuario HI-CA-01 a HI-CA-08.
-   Los riesgos más relevantes son la calidad de los datos de entrada y la posible diferencia de estructura entre el dataset de prueba y el dataset real de la empresa; ambos tienen plan de contingencia definido.
-   El proyecto está listo para avanzar a la Fase 2: Comprensión de los Datos, donde se realizará el Análisis Exploratorio de Datos (EDA) para estudiar el dataset de prueba en detalle.

**El objetivo final es que Mueblería López cuente con una herramienta simple, confiable y adaptada a su realidad, que le permita evolucionar hacia una cultura de toma de decisiones basada en datos.**