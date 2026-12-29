---
locale: es
slug: monetization-strategy-lab
order: 8
title: Laboratorio de Monetización
eyebrow: "Analítica de precios"
description: "Un laboratorio de precios de suscripción que concilia la variación de pagos, evalúa pronósticos en semanas reservadas y ayuda a diseñar un experimento de renovación."
role: "Métricas financieras · pronósticos · diseño experimental"
year: 2026
dataKind: restricted
dataLabel: "Datos autorizados de la competición KKBox, analizados localmente"
question: "¿Qué cambió en los pagos de suscripción y qué oferta de renovación merece una prueba?"
repoUrl: https://github.com/J0BS013/monetization-strategy-lab
sourceCommit: 51efa816bd86383a99f8b7f0ff107caeabbe0089
evidence:
  - label: "Conciliación financiera"
    value: "Origen e indicadores conciliados"
  - label: "Evaluación del pronóstico"
    value: "4 semanas reservadas"
  - label: "Validación automatizada"
    value: "69 pruebas aprobadas"
scope:
  - "Análisis histórico local. La evidencia pública cubre la metodología, la conciliación y las pruebas."
---

## Qué es este proyecto

Al cierre del mes, un equipo de precios puede ver que los pagos subieron y todavía tener que decidir qué investigar. ¿Los clientes compraron más tiempo de suscripción, cambiaron la combinación de planes o pagaron más por un servicio comparable? Cada respuesta orienta una investigación distinta.

Construí Monetization Strategy Lab para conectar ese cierre con una propuesta de experimento. El espacio reúne pagos conciliados, una descomposición de precio, volumen y mezcla, pronósticos semanales y un simulador de ofertas de renovación. Lo ejecuté en un entorno local con transacciones históricas autorizadas de la competición KKBox.

## Qué significa volumen en una suscripción

Quien pasa de un plan de 30 días a uno de 90 compra más tiempo de servicio en una sola transacción. El recuento de transacciones pierde ese cambio. Definí el volumen como **días nominales de plan comprados, divididos por 30** y el precio unitario como el pago por esa unidad. Así se pueden comparar diferentes duraciones.

El análisis compara meses completos y agrupa las transacciones por tramo de duración y método de pago. Entre segmentos presentes en ambos meses, calcula primero el efecto del volumen, después el cambio en la participación de los segmentos y, por último, la variación del precio unitario observado. Las entradas, las salidas y los pagos fuera del grupo principal completan la descomposición. Sus componentes concilian con la variación total de los pagos registrados.

La diferencia entre el precio de lista y el pagado indica dónde investigar. Los cambios en el precio observado también pueden reflejar promociones, condiciones de pago o diferencias entre quienes decidieron comprar. El historial ayuda a formular una hipótesis concreta.

<figure class="project-figure monetization-preview">
  <a href="/joabe-santos-portfolio/images/projects/monetization-pricing-preview.jpg"><img src="/joabe-santos-portfolio/images/projects/monetization-pricing-preview.jpg" alt="Vista Pricing Intelligence con los componentes volumen, mezcla y precio y los valores ocultos." width="1280" height="601" loading="lazy" decoding="async" style="display:block; width:100%; height:auto;"></a>
  <figcaption>Pricing Intelligence. La vista previa muestra los componentes del puente con los valores de la competición ocultos.</figcaption>
</figure>

## Cómo evalué el pronóstico

Comparé tres referencias semanales: repetir el último importe observado, promediar las cuatro semanas anteriores y ajustar una tendencia amortiguada con el método de Holt. Para cada fecha de corte utilicé solo las semanas disponibles en ese momento. Reservé las **cuatro semanas finales** para evaluar la elección del modelo por separado.

Un modelo más elaborado debe reducir el error de validación frente a la alternativa más sencilla. El panel muestra el error absoluto en moneda, el error relativo al volumen de pagos y su dirección. Los intervalos aparecen cuando hay suficientes errores históricos comparables. Así, Finanzas puede usar la referencia para planificar y entender cuánto pueden desviarse los pagos observados.

## Un pago válido puede tener una renovación incierta

Dos registros del mismo día pueden dejar sin resolver el orden de los cambios de una suscripción. El pago puede entrar en el cierre financiero. Clasifiqué esos resultados de renovación como **desconocidos** y separé las oportunidades cuya ventana de 30 días sigue abierta. El panel permite inspeccionar el denominador de la tasa.

Comparé la aproximación de churn con las etiquetas oficiales para los casos observables. Las transacciones disponibles terminan en marzo de 2017. Un vencimiento a finales de marzo requiere observaciones hasta abril para completar la ventana del proyecto. Las fechas de corte originales de las etiquetas tampoco están confirmadas. La auditoría registra la cobertura y los motivos de exclusión. [Catálogo oficial de KKBox](https://www.kaggle.com/competitions/kkbox-churn-prediction-challenge/data)

## Qué prueba de renovación haría

El simulador parte de un mes histórico completo. Al cambiar el precio propuesto y la respuesta supuesta de la demanda, muestra cuánta exposición se puede perder antes de que un aumento deje de compensar. Esa sensibilidad identifica los supuestos que requieren un experimento.

Asignaría al azar a los usuarios elegibles entre la oferta actual y una alternativa antes de la exposición. La métrica principal sería **pagos por usuario elegible**, incluyendo a quienes reciben la oferta y no compran. La renovación serviría como límite para la decisión. Antes de comenzar acordaría con Finanzas y Retención qué ganancia merece el cambio, qué pérdida de renovación se acepta y cuánta observación hace falta. El caso entrega el diseño del experimento.

<figure class="project-figure monetization-preview">
  <a href="/joabe-santos-portfolio/images/projects/monetization-scenario-preview.jpg"><img src="/joabe-santos-portfolio/images/projects/monetization-scenario-preview.jpg" alt="Scenario Lab con controles de precio y elasticidad y una matriz de sensibilidad teórica." width="1280" height="720" loading="lazy" decoding="async" style="display:block; width:100%; height:auto;"></a>
  <figcaption>Scenario Lab. Los colores muestran cómo responde la fórmula a supuestos de precio y elasticidad, con pérdida adicional de exposición igual a cero.</figcaption>
</figure>

## Implementación y validación

Construí la ingestión en Python, las métricas y comprobaciones en dbt sobre DuckDB, la evaluación estadística y el panel de seis páginas en Streamlit. Cada actualización escribe en una base de datos separada. El panel la adopta después de verificarla, lo que preserva la última versión aprobada ante fallos.

Con datos reales, una comprobación de claves duplicadas superó la memoria disponible. Dividí la comprobación por clave para mantener la comparación exacta. Dos actualizaciones con las mismas entradas coincidieron en los principales totales financieros. Las **69 pruebas automatizadas** cubren reglas de conciliación, cortes temporales y madurez de las renovaciones. La integración continua usa registros ficticios pequeños y aislados.

El repositorio público reúne el código, las pruebas y las instrucciones de ejecución. Los resultados detallados y el memorando basado en las cifras de la competición quedan en el entorno autorizado. [Definiciones de métricas](https://github.com/J0BS013/monetization-strategy-lab/blob/main/docs/metric_dictionary.md) · [Evidencia de ejecución](https://github.com/J0BS013/monetization-strategy-lab/blob/main/docs/real_data_execution.md)
