**DOCUMENTO DE VISIÓN**

**Sistema de Análisis y Predicción de Ventas**

*Mueblería López — Bucaramanga, Colombia*

| **Versión** | 2.0 |
| --- | --- |
| **Fecha** | Marzo 2026 |
| **Estado** | Aprobado |
| **Proyecto** | Sistema de Análisis y Predicción de Ventas |
| **Cliente** | Mueblería López — Bucaramanga |
| **Metodología** | CRISP-DM (6 fases) |

**Declaración de Visión**

*"Convertir los datos históricos de ventas de Mueblería López en decisiones estratégicas de inventario y comercialización, mediante una herramienta simple, accesible y basada en Machine Learning."*

# **Historial de Revisiones**

| **Versión** | **Fecha** | **Descripción del Cambio** | **Autor** |
| --- | --- | --- | --- |
| 1.0 | 2026 | Versión inicial del documento de visión | Equipo del proyecto |
| 2.0 | Marzo 2026 | Revisión completa: se agregan stakeholders detallados, posicionamiento del producto, necesidades vs. características, criterios de éxito medibles, roadmap por fases y aclaración sobre dataset de prueba | Equipo del proyecto |

# **1\. Introducción**

## **1.1 Propósito del Documento**

Este Documento de Visión define la dirección estratégica del Sistema de Análisis y Predicción de Ventas para Mueblería López. Establece el problema de negocio que motiva el proyecto, la solución propuesta, los interesados involucrados y el valor esperado que el sistema aportará a la empresa.

Este documento sirve como punto de partida para todos los artefactos del proyecto: el SRS (IEEE 830), las Historias de Usuario y la metodología CRISP-DM. Todo el equipo involucrado debe conocerlo y usarlo como referencia para tomar decisiones de diseño y priorización.

## **1.2 Alcance**

El sistema abarca las siguientes capacidades funcionales en su versión 1.0:

| **Dentro del alcance (v1.0)** | **Fuera del alcance (v1.0)** |
| --- | --- |
| Carga de datos desde archivos CSV o Excel, Limpieza y validación automática de datos, Predicción básica de ventas con regresión, Reportes y gráficos de comportamiento de ventas, Ranking de productos más vendidos, Alertas de bajo inventario, Actualización periódica del dataset | Procesamiento de datos en tiempo real, Integración con sistemas POS externos, Módulo de gestión de clientes (CRM), Acceso web o desde dispositivos móviles, Despliegue en la nube, Notificaciones automáticas por email o WhatsApp, Modelos de ML avanzados (XGBoost, redes neuronales) |

## **1.3 Definiciones y Acrónimos**

| **Término** | **Definición** |
| --- | --- |
| **CRISP-DM** | Cross-Industry Standard Process for Data Mining. Metodología de seis fases para proyectos de minería de datos. |
| **Machine Learning (ML)** | Subcampo de la inteligencia artificial que permite aprender patrones automáticamente desde datos históricos. |
| **Dataset de prueba** | Conjunto de datos público (Furniture_1.csv) utilizado para desarrollar y validar el sistema. NO son datos reales de Mueblería López. |
| **Dataset real** | Datos históricos reales de Mueblería López que se incorporarán al sistema una vez validado el prototipo. |
| **KPI** | Key Performance Indicator. Indicador clave para medir el logro de un objetivo del negocio. |
| **Revenue** | Ingreso total generado por una transacción de venta. Puede ser negativo si el costo supera los ingresos. |
| **Stakeholder** | Persona u organización con interés directo o indirecto en el proyecto y sus resultados. |
| **SRS** | Software Requirements Specification. Especificación de Requisitos de Software bajo el estándar IEEE 830. |

# **2\. Posicionamiento**

## **2.1 Oportunidad de Negocio**

Mueblería López opera en un mercado competitivo en Bucaramanga donde la eficiencia operativa es determinante para la rentabilidad. Las empresas del sector mobiliario enfrentan el reto particular de gestionar productos de alto volumen físico, lo que implica costos de almacenamiento elevados y riesgo de capital inmovilizado.

La adopción de herramientas de análisis de datos representa una oportunidad concreta para transformar la operación de la empresa: pasar de decisiones basadas en intuición a decisiones respaldadas por datos históricos, sin necesidad de invertir en infraestructura tecnológica costosa.

## **2.2 Declaración del Problema**

| **Componente** | **Descripción** |
| --- | --- |
| **El problema de** | La gestión ineficiente del inventario y la toma de decisiones comerciales basadas en intuición, sin respaldo de datos históricos. |
| **Afecta a** | Al administrador de Mueblería López, a los empleados y a la rentabilidad general del negocio. |
| **El impacto es** | Exceso de inventario de baja rotación, quiebres de stock en temporadas de alta demanda, descuentos reactivos que reducen el margen de ganancia y capital de trabajo inmovilizado. |
| **Una solución exitosa sería** | Un sistema simple que permita al administrador cargar sus datos de ventas, visualizar el comportamiento histórico, recibir predicciones básicas y alertas de inventario, y tomar decisiones informadas sin conocimientos técnicos. |

## **2.3 Declaración de Posicionamiento del Producto**

| **Componente** | **Descripción** |
| --- | --- |
| **Para** | Mueblería López — empresa pequeña de comercialización de muebles en Bucaramanga. |
| **Quién** | El administrador que hoy toma decisiones de inventario basándose en la experiencia y sin herramientas de análisis. |
| **El sistema es** | Una herramienta de escritorio de análisis y predicción de ventas. |
| **Que permite** | Cargar datos históricos, obtener predicciones de ventas, identificar productos de mayor demanda y recibir alertas de bajo inventario. |
| **A diferencia de** | Gestionar el negocio únicamente desde hojas de cálculo Excel o de forma intuitiva sin análisis sistemático. |
| **Nuestro sistema** | No requiere conocimientos técnicos, funciona con archivos CSV o Excel existentes y es de código abierto (costo cero en licencias). |

# **3\. Stakeholders (Interesados) y Usuarios**

## **3.1 Resumen de Stakeholders**

Los stakeholders son todas las personas u organizaciones con interés en el desarrollo y resultado del sistema. La siguiente tabla describe su rol, necesidad principal y nivel de influencia en el proyecto:

| **Stakeholder** | **Rol en el Proyecto** | **Necesidad Principal** | **Influencia** | **Interés** |
| --- | --- | --- | --- | --- |
| **Administrador / Dueño** | Usuario principal y patrocinador del proyecto | Tomar decisiones de compra e inventario con datos confiables, sin necesidad de conocimientos técnicos. | **Alta** | **Alto** |
| **Empleado / Vendedor** | Usuario secundario del sistema | Consultar fácilmente qué productos tienen mayor demanda y qué artículos están bajos en inventario. | **Baja** | **Medio** |
| **Analista de Datos** | Desarrollador y responsable técnico | Diseñar un sistema mantenible, con modelos de ML precisos y código modular que pueda actualizarse. | **Alta** | **Alto** |
| **Empresa (Mueblería López)** | Beneficiaria directa del sistema | Mejorar la rentabilidad, reducir el exceso de inventario y ser más competitiva en el mercado local. | **Alta** | **Alto** |

## **3.2 Perfiles de Usuario**

### **Administrador / Dueño**

| **Descripción** | Propietario y gerente de Mueblería López. Responsable de las decisiones de compra, precios y estrategia comercial. |
| --- | --- |
| **Nivel técnico** | Básico. Maneja computador y hojas de cálculo Excel, pero sin conocimientos de programación ni análisis de datos. |
| **Responsabilidades** | Cargar datos de ventas, consultar predicciones y reportes, revisar alertas de inventario y tomar decisiones de reposición. |
| **Criterio de éxito** | Puede usar el sistema de forma autónoma tras una capacitación de máximo 4 horas. Los resultados le parecen útiles y comprensibles. |

### **Empleado / Vendedor**

| **Descripción** | Personal de ventas de la empresa. Atiende clientes, verifica disponibilidad de productos y consulta información operativa. |
| --- | --- |
| **Nivel técnico** | Básico. Solo consulta información, no carga ni modifica datos. |
| **Responsabilidades** | Consultar el ranking de productos más vendidos y el estado del inventario disponible. |
| **Criterio de éxito** | Puede encontrar la información que necesita en menos de 2 minutos, sin ayuda del administrador. |

# **4\. Problema del Negocio**

## **4.1 Contexto**

Mueblería López es una empresa familiar pequeña ubicada en Bucaramanga, Colombia. Comercializa muebles para el hogar (camas, sillas, escritorios, sofás y mesas) tanto en canal físico (retail) como en canal en línea (online), atendiendo zonas urbanas, suburbanas y rurales de la región.

El sector mobiliario presenta características que lo hacen especialmente sensible a la gestión del inventario: los productos son voluminosos y de alto costo de almacenamiento, la demanda varía significativamente por temporada, y los márgenes de ganancia pueden erosionarse rápidamente con descuentos mal aplicados.

Actualmente, el administrador toma todas las decisiones de compra, precios y descuentos basándose en su experiencia y criterio personal, sin el respaldo de análisis de datos formales.

## **4.2 Problemas Identificados e Impacto**

| **#** | **Problema** | **Causa Raíz** | **Impacto en el Negocio** |
| --- | --- | --- | --- |
| **P-01** | Exceso de inventario en productos de baja rotación | Compras basadas en intuición sin análisis de demanda histórica | Capital inmovilizado, mayores costos de almacenamiento |
| **P-02** | Quiebres de stock en temporadas de alta demanda | No se anticipa la demanda estacional (Spring/Summer) | Pérdida de ventas, clientes insatisfechos |
| **P-03** | Descuentos aplicados de forma reactiva y sin análisis | No existe información sobre qué descuentos generan pérdidas | Reducción del margen de ganancia (revenue negativo en 19.3% de transacciones) |
| **P-04** | Dificultad para identificar los productos de mayor demanda | No hay herramienta para analizar el historial de ventas por categoría | Abastecimiento sin priorización, oportunidades de venta desaprovechadas |
| **P-05** | Toma de decisiones basada solo en experiencia | Ausencia de una herramienta de análisis de datos accesible | Alta incertidumbre, mayor riesgo de errores costosos |

**⚠ Hallazgo del EDA:** El Análisis Exploratorio de Datos (Fase 2 de CRISP-DM) confirmó que el revenue negativo en el 19.3% de las transacciones del dataset de prueba se debe principalmente al bajo volumen de ventas por transacción (promedio 15.66 unidades), no a los descuentos. Esto indica que el problema de gestión de inventario y predicción de demanda es el más crítico a resolver.

# **5\. Visión de la Solución**

## **5.1 Descripción de la Solución**

El Sistema de Análisis y Predicción de Ventas es una herramienta de escritorio desarrollada en Python que permite al administrador de Mueblería López cargar sus datos históricos de ventas y obtener análisis, predicciones y alertas accionables, sin requerir conocimientos técnicos.

El sistema está diseñado bajo el principio de simplicidad funcional: no busca ser la solución más sofisticada del mercado, sino la herramienta más práctica y accesible para las necesidades reales de una empresa pequeña.

**⚠ Sobre el dataset de prueba:** Durante el desarrollo del sistema se utiliza el dataset público Furniture\_1.csv (2.500 registros, dominio público) para construir y validar todos los módulos. Cuando el sistema esté validado, se realizará la transición a los datos reales de la empresa sin necesidad de reescribir el código, únicamente adaptando el módulo de carga al formato del archivo real.

## **5.2 Necesidades del Usuario vs. Características del Sistema**

La siguiente tabla vincula cada necesidad identificada en los stakeholders con la característica del sistema que la resuelve:

| **ID** | **Necesidad del Usuario** | **Característica del Sistema** | **Historia Vinculada** |
| --- | --- | --- | --- |
| **N-01** | Cargar y organizar datos de ventas fácilmente | Módulo de carga: acepta CSV y Excel, muestra resumen de registros cargados | HI-CA-01 / RF-01 |
| **N-02** | Saber si los datos tienen errores antes de analizar | Módulo de validación: detecta nulos, duplicados y valores fuera de rango | HI-CA-02 / RF-02 |
| **N-03** | Anticipar qué productos venderá más el próximo período | Módulo de predicción: regresión supervisada sobre datos históricos | HI-CA-03 / RF-03 |
| **N-04** | Visualizar el comportamiento de ventas en gráficos claros | Módulo de reportes: gráficos de barras, líneas y tablas filtrables | HI-CA-04 / RF-04 |
| **N-05** | Conocer qué productos tienen mayor demanda | Módulo de análisis: ranking de productos por unidades vendidas e ingresos | HI-CA-05 / RF-05 |
| **N-06** | Recibir aviso antes de quedarse sin stock | Módulo de alertas: detecta productos con inventario bajo el umbral y genera alerta visual | HI-CA-06 / RF-06 |
| **N-07** | Mantener los datos actualizados mensualmente | Módulo de actualización: permite reemplazar o agregar nuevos registros al dataset | HI-CA-08 / RF-07 |

## **5.3 Criterios de Éxito del Proyecto**

El proyecto se considerará exitoso cuando se cumplan los siguientes criterios, divididos en metas de negocio y metas técnicas:

| **ID** | **Tipo** | **Criterio de Éxito** | **Forma de Verificación** |
| --- | --- | --- | --- |
| **CE-01** | **Negocio** | El administrador puede cargar un archivo de ventas y obtener resultados sin asistencia técnica | Prueba de usabilidad con el administrador real |
| **CE-02** | **Negocio** | Las alertas de inventario permiten anticipar reposiciones antes de que ocurra un quiebre de stock | Seguimiento durante 2 temporadas consecutivas |
| **CE-03** | **Negocio** | El administrador usa el sistema al menos una vez por semana para consultar reportes o predicciones | Registro de sesiones de uso durante el primer mes |
| **CE-04** | **Técnico** | Las predicciones generadas son coherentes con el comportamiento histórico observado por el administrador | Validación cualitativa por el administrador |
| **CE-05** | **Técnico** | El tiempo de procesamiento para predicción no supera los 30 segundos en el equipo estándar de la empresa | Prueba de rendimiento con dataset de 2.500+ registros |
| **CE-06** | **Técnico** | El modelo puede re-entrenarse con los datos reales de la empresa sin modificar el código fuente | Prueba de re-entrenamiento con un nuevo dataset |

# **6\. Arquitectura y Stack Tecnológico**

## **6.1 Componentes del Sistema**

El sistema está organizado en módulos independientes, siguiendo el principio de separación de responsabilidades. Cada módulo tiene una función específica y puede mantenerse o actualizarse sin afectar a los demás:

| **#** | **Módulo** | **Responsabilidad** | **Tecnología Principal** |
| --- | --- | --- | --- |
| **M-01** | **Carga y Validación** | Lectura de archivos CSV/Excel, validación de estructura y tipos de datos | Python — Pandas |
| **M-02** | **Preparación de Datos** | Limpieza, codificación de variables categóricas, normalización y feature engineering | Python — Pandas, NumPy, Scikit-learn |
| **M-03** | **Modelado y Predicción** | Entrenamiento del modelo de regresión y generación de predicciones de ventas | Python — Scikit-learn |
| **M-04** | **Visualización y Reportes** | Generación de gráficos, tablas de resumen y reportes de comportamiento de ventas | Python — Matplotlib, Seaborn |
| **M-05** | **Alertas de Inventario** | Detección de productos bajo el umbral de stock y generación de alertas visuales | Python — lógica de reglas de negocio |
| **M-06** | **Configuración** | Gestión de preferencias del usuario: umbrales, dashboard, sesiones | Python — archivos de configuración JSON |

## **6.2 Flujo de Datos del Sistema**

El flujo de datos sigue una secuencia lineal con puntos de control en cada etapa:

| **Paso** | **Etapa** | **Descripción** | **Módulo** |
| --- | --- | --- | --- |
| **1** | **Entrada de datos** | El administrador selecciona y carga el archivo CSV o Excel de ventas | M-01 — Carga y Validación |
| **2** | **Validación** | El sistema detecta errores de calidad: nulos, duplicados, valores fuera de rango | M-01 — Carga y Validación |
| **3** | **Limpieza** | Se aplican transformaciones: codificación categórica, tratamiento de outliers, normalización | M-02 — Preparación de Datos |
| **4** | **Modelado** | Se entrena el modelo de regresión con los datos limpios y se generan predicciones | M-03 — Modelado y Predicción |
| **5** | **Análisis** | Se calculan métricas de ventas, rankings de productos y tendencias por temporada | M-04 — Visualización |
| **6** | **Alertas** | El sistema evalúa el inventario y genera alertas para productos bajo el umbral | M-05 — Alertas |
| **7** | **Presentación** | El usuario visualiza gráficos, reportes, predicciones y alertas en pantalla | M-04 — Visualización |

## **6.3 Stack Tecnológico**

| **Tecnología** | **Versión** | **Categoría** | **Uso en el Sistema** |
| --- | --- | --- | --- |
| **Python** | 3.8 o superior | Lenguaje principal | Desarrollo de todos los módulos del sistema |
| **Pandas** | Última estable | Manipulación de datos | Carga, limpieza y transformación del dataset |
| **NumPy** | Última estable | Cómputo numérico | Operaciones matemáticas y estadísticas |
| **Scikit-learn** | Última estable | Machine Learning | Entrenamiento del modelo de regresión |
| **Matplotlib / Seaborn** | Última estable | Visualización | Gráficos de barras, líneas de tendencia y reportes |
| **Power BI (opcional)** | Desktop | Dashboard ejecutivo | Visualización avanzada para el administrador en fases futuras |

**✔ Costo de licencias:** Todas las tecnologías del stack principal (Python, Pandas, NumPy, Scikit-learn, Matplotlib/Seaborn) son de código abierto y no tienen costo de licencia. El proyecto no requiere inversión en software.

# **7\. Restricciones, Suposiciones y Riesgos**

## **7.1 Restricciones**

| **ID** | **Tipo** | **Descripción** |
| --- | --- | --- |
| **R-01** | Tecnológica | El sistema debe desarrollarse en Python como lenguaje principal, sin costo de licencias. |
| **R-02** | Datos | Solo se aceptan archivos en formato CSV o Excel como fuente de datos. No hay integración con BD externas. |
| **R-03** | Operacional | El sistema no opera en tiempo real. Trabaja con datos históricos cargados manualmente. |
| **R-04** | Hardware | Debe funcionar en el computador estándar de la empresa, sin GPU ni infraestructura especial. |
| **R-05** | Versión | La v1.0 es un prototipo funcional. No contempla alta disponibilidad ni acceso simultáneo multiusuario. |

## **7.2 Suposiciones**

-   Los datos históricos de ventas que entregue la empresa tienen una estructura exportable en CSV o Excel.
-   La empresa mantiene al menos un registro histórico mensual de ventas para alimentar el sistema.
-   El administrador recibirá capacitación básica de 2 a 4 horas antes de usar el sistema de forma autónoma.
-   El dataset de prueba (Furniture\_1.csv) es suficientemente representativo para desarrollar y validar el prototipo.
-   El equipo de cómputo de la empresa tiene Python 3.8+ instalado o puede instalarse sin restricciones de TI.

## **7.3 Riesgos Principales**

| **ID** | **Riesgo** | **Prob.** | **Impacto** | **Mitigación** |
| --- | --- | --- | --- | --- |
| **RI-01** | Los datos reales de la empresa tienen una estructura muy diferente al dataset de prueba | **Media** | **Alto** | Diseñar el módulo de carga con mapeo flexible de columnas |
| **RI-02** | Baja calidad de los datos históricos reales (muchos nulos o errores) | **Alta** | **Alto** | Módulo de validación robusto; guiar al administrador en la limpieza |
| **RI-03** | Baja adopción del sistema por el administrador o empleados | **Media** | **Medio** | Diseño de interfaz simple; capacitación práctica antes del despliegue |
| **RI-04** | Predicciones poco precisas por volumen insuficiente de datos | **Media** | **Medio** | Usar modelos simples como base; mejorar con más datos a medida que crezca el historial |
| **RI-05** | El administrador no tiene tiempo para actualizar los datos periódicamente | **Baja** | **Bajo** | Diseñar el proceso de actualización para que tome menos de 5 minutos |

# **8\. Roadmap del Proyecto**

## **8.1 Fases de Desarrollo (CRISP-DM)**

| **Fase** | **Semana** | **CRISP-DM** | **Entregable** | **Estado** |
| --- | --- | --- | --- | --- |
| **1** | 1 | **Comprensión del Negocio** | Documento de Visión + CRISP-DM Fase 1 | **✔ Completada** |
| **2** | 2–3 | **Comprensión de los Datos** | Reporte EDA + informe de calidad de datos | **✔ Completada** |
| **3** | 3–4 | **Preparación de Datos** | Dataset limpio + variables codificadas listas para modelado | **En progreso** |
| **4** | 5–6 | **Modelado** | Modelos entrenados: regresión (predicción ventas) + reglas alertas | **Pendiente** |
| **5** | 7 | **Evaluación** | Reporte de evaluación validado con el administrador | **Pendiente** |
| **6** | 8 | **Despliegue** | Sistema operativo + manual de usuario + capacitación | **Pendiente** |

## **8.2 Mejoras Futuras (v2.0 en adelante)**

| **ID** | **Mejora Propuesta** | **Versión Objetivo** | **Beneficio Esperado** |
| --- | --- | --- | --- |
| **MF-01** | Conexión directa con software de caja/POS de la empresa | **v2.0** | Eliminar carga manual de datos |
| **MF-02** | Dashboard interactivo en Power BI con filtros dinámicos | **v2.0** | Mejor experiencia visual para el administrador |
| **MF-03** | Modelos ML avanzados: XGBoost, Gradient Boosting | **v2.1** | Mayor precisión en predicciones estacionales |
| **MF-04** | Acceso web o desde dispositivos móviles | **v2.1** | Acceso al sistema desde cualquier lugar |
| **MF-05** | Alertas automáticas por correo electrónico o WhatsApp | **v2.2** | Notificaciones proactivas sin abrir el sistema |
| **MF-06** | Módulo básico de gestión de clientes (CRM) | **v3.0** | Identificar clientes de alto valor y personalizar estrategias |

# **9\. Conclusión**

Este Documento de Visión establece la dirección estratégica del Sistema de Análisis y Predicción de Ventas para Mueblería López. Las conclusiones principales son:

-   El problema central de la empresa es la gestión ineficiente del inventario derivada de la ausencia de análisis de datos, con impacto directo en la rentabilidad y el flujo de caja.
-   La solución propuesta es accesible, de bajo costo (cero en licencias) y diseñada específicamente para las capacidades técnicas y operativas de una empresa pequeña.
-   El sistema se desarrolla y valida con un dataset de prueba público (Furniture\_1.csv), con diseño flexible para transicionar a los datos reales de la empresa sin reescribir el código.
-   Los seis criterios de éxito definidos son verificables y centrados en el valor real para el negocio, no solo en métricas técnicas.
-   El roadmap de 8 semanas basado en CRISP-DM garantiza un desarrollo iterativo, con las Fases 1 y 2 ya completadas y la Fase 3 en progreso.
-   Las mejoras futuras están planificadas en versiones incrementales (v2.0, v2.1, v2.2), permitiendo que el sistema crezca con las necesidades del negocio.

**La implementación de este sistema permitirá a Mueblería López evolucionar hacia una cultura de toma de decisiones basada en datos, reduciendo la incertidumbre operativa y fortaleciendo su competitividad en el mercado de Bucaramanga.**