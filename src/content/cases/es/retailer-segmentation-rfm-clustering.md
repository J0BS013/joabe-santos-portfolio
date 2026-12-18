---
locale: es
slug: retailer-segmentation-rfm-clustering
order: 6
title: Decisiones de Campaña con RFM
eyebrow: Análisis de Clientes
description: Un proceso de análisis que agrupa compradores por su historial y recomienda retención, lealtad o reactivación cuando el retorno esperado del escenario cubre los costos.
role: Segmentación · política de campaña · proceso analítico
year: 2026
dataKind: public
dataLabel: UCI Online Retail II
question: ¿Qué clientes merecen inversión de retención y cuándo no contactar es la mejor decisión?
repoUrl: https://github.com/J0BS013/retailer-segmentation-rfm-clustering
image: /images/projects/retailer-segmentation-rfm-clustering.png
socialImage: /social/retailer-segmentation-rfm-clustering.png
imageAlt: Participación de clientes e ingresos entre los segmentos Champions, Loyal, At Risk, Lost y New.
sourceCommit: 4374d4e31555ebf3734a301da98da333de9ced81
evidence:
  - label: Clientes
    value: "5.878"
  - label: Transacciones
    value: "1,04 M"
  - label: Ingresos en Champions
    value: "68,2%"
  - label: Silhouette de k-means
    value: "0,61"
scope:
  - Transacciones públicas combinadas con escenarios económicos explícitos de campaña.
---

## Qué es este proyecto

Decisiones de Campaña con RFM transforma 1,04 millones de transacciones públicas en grupos de clientes y una tabla de acciones de campaña. Cada cliente recibe una recomendación de retención, lealtad o reactivación, o la decisión de no contactar, con un valor neto esperado basado en supuestos explícitos de respuesta, margen y costo de contacto.

RFM significa recencia, frecuencia y valor monetario: cuánto tiempo ha pasado desde la última compra, cuántos pedidos hizo el cliente y cuánto gastó. Estas medidas hacen comprensibles los grupos para quien gestiona campañas. K-means es un algoritmo separado que agrupa comportamientos similares y comprueba si la estructura también aparece sin las reglas manuales de los segmentos.

La segmentación solo importa cuando cambia una acción. La pregunta práctica es qué clientes deben recibir inversión de retención, lealtad o reactivación y cuáles no deben recibir contacto pagado porque el valor esperado no justifica el costo.

El resultado combina una política RFM interpretable con una capa de decisión de campaña. Cada cliente recibe un segmento, una acción recomendada o la decisión de no contactar, y un valor neto esperado bajo supuestos visibles.

## De transacciones a comportamiento

Los datos públicos de Online Retail II contienen 1.041.670 transacciones entre diciembre de 2009 y diciembre de 2011. El proceso depura la semántica transaccional, identifica clientes y calcula Recencia, Frecuencia y Valor Monetario para 5.878 clientes.

Los quintiles RFM crean segmentos deterministas y explicables. K-means sobre variables transformadas funciona como validación, no como sustituto opaco. Cinco grupos produjeron un máximo local del coeficiente silhouette de 0,61 y respaldaron la estructura de comportamiento.

Los quintiles dividen a los clientes en cinco bandas por medida. Silhouette compara la proximidad de cada cliente a su propio grupo con su proximidad a los demás; valores mayores indican una separación más clara. El valor 0,61 describe la estructura de los grupos, sin medir rentabilidad ni respuesta a campañas.

## Hallazgos

Champions son solo 22,0% de los clientes, pero concentran 68,2% de los ingresos. Promedian £9.361,66 de gasto, 17,1 pedidos y apenas 18,7 días desde su última compra. Loyal Customers representan 24,0% de los clientes y 15,5% de los ingresos.

At Risk es diferente: 14,0% de los clientes, 9,2% de los ingresos y £1.983,10 de gasto medio, pero 368,1 días desde la última compra. Lost es el grupo más grande con 32,5%, aunque aporta solo 4,9% de los ingresos y promedia 1,3 pedidos.

Esa concentración indica un riesgo de desperdicio en campañas indiscriminadas. La inactividad de alto valor necesita una intervención diferente al comportamiento ocasional de bajo valor.

Champions son clientes recientes, frecuentes y de alto gasto; Loyal Customers compran regularmente. At Risk y Lost representan niveles de inactividad según las reglas. La concentración de ingresos ayuda a priorizar escenarios distintos, pero no demuestra qué oferta causará una nueva compra.

## Capa de decisión de campaña

La política combina respuesta base, conversión incremental, margen, costo de contacto e incentivo. Son supuestos explícitos del escenario, no conclusiones inferidas de los datos. El cliente se contacta solo si la acción tiene un valor neto esperado positivo; de lo contrario, la decisión es no contactar.

Así, el equilibrio entre costo y beneficio puede revisarse. Los supuestos pueden cambiar y las decisiones afectadas quedan visibles, sin ocultar la lógica dentro de una etiqueta de grupo.

El valor neto esperado es el beneficio ponderado por las probabilidades supuestas, después de costos. Como la respuesta incremental es un supuesto, la política es una simulación económica. Antes de activar una campaña, la prueba recomendada conserva aleatoriamente un grupo de control dentro de cada segmento para medir el margen adicional causado por el contacto, después de costos variables relevantes.

## Lo que descarté

Descarté usar las etiquetas de k-means como respuesta final. Los números de los grupos no tienen un significado estable ni explican una intervención. La política RFM determinista sigue siendo operativa porque puede auditarse; el agrupamiento verifica si la estructura es plausible.

También descarté contactar a todo cliente Lost. Su volumen parece atractivo, pero la baja frecuencia y pequeña participación en ingresos dificultan justificar una campaña amplia de reactivación. Solo la porción de mayor valor debe pasar la regla económica positiva.

## Validación y reproducibilidad

Pandera valida contratos, Parquet conserva resultados con tipos definidos y DuckDB permite la inspección analítica. Las pruebas, Docker y la integración continua hacen reproducible el proceso. Un archivo versionado de métricas conecta las afirmaciones del README y del portafolio con los resultados generados.

## Qué significa la recomendación

RFM describe el comportamiento pasado y la política evalúa escenarios transparentes; ninguno se presenta como respuesta incremental ni como valor de vida del cliente medido. El diseño recomendado para activación utiliza un grupo de control definido dentro de cada segmento y mide el margen de contribución incremental, con frecuencia de contacto y bajas como límites de seguridad.
