---
locale: es
slug: commerce-discovery-lab
order: 2
title: Laboratorio de Búsqueda y Recomendación de Productos
eyebrow: Búsqueda y Ciencia de Decisiones
description: "Una demo de búsqueda y recomendación de productos que compara relevancia, tiempo de respuesta y compras simuladas con datos sintéticos reproducibles."
role: "Ingeniería de búsqueda · evaluación · analytics"
year: 2026
dataKind: synthetic
dataLabel: "Catálogo sintético con semilla explícita"
question: "¿Cómo puede una tienda ayudar a encontrar productos relevantes y medir si un cambio en la búsqueda mejora la experiencia?"
repoUrl: https://github.com/J0BS013/commerce-discovery-lab
image: /images/projects/commerce-discovery-lab.png
socialImage: /social/commerce-discovery-lab.png
imageAlt: Interfaz de Commerce Discovery Lab comparando resultados de búsqueda léxica e híbrida.
sourceCommit: 9b6e7dfe5d69f380fb559e6144b2c6a25313bd6b
evidence:
  - label: "Validación"
    value: "76 pruebas aprobadas"
  - label: "Recuperación"
    value: "Mismos productos encontrados"
  - label: "Experimento"
    value: "A/B simulado por usuario"
scope:
  - "Datos sintéticos y mediciones locales; la demo se ejecuta localmente."
---

## Qué es este proyecto

El Laboratorio de Búsqueda y Recomendación de Productos, llamado Commerce Discovery Lab en el repositorio, es una demo de búsqueda y recomendación de productos construida sobre el catálogo de una tienda sintética. Permite buscar, filtrar por categoría, precio y disponibilidad, comparar dos formas de ordenar los resultados, abrir un producto y explorar recomendaciones relacionadas.

El proyecto conecta esa experiencia con una pregunta práctica: ¿un cambio en la búsqueda permite recuperar productos más rápido, mostrar resultados más relevantes o generar más compras? Cada pregunta se evalúa por separado, con datos reproducibles, mediciones locales de rendimiento y un experimento simulado.

## El problema de producto

Una tienda necesita decidir qué productos mostrar primero. Las palabras de la consulta son una señal; el historial de compras es otra. Añadir ese historial puede cambiar el orden sin mejorar la relevancia. Una búsqueda más rápida también puede devolver los mismos productos sin cambiar el comportamiento de compra.

Construí el laboratorio para poder examinar esas diferencias. El catálogo, la actividad y los resultados de compra son sintéticos, por lo que las conclusiones describen este entorno controlado.

## Qué construí

Con asistencia de IA para programación, construí el motor de búsqueda en Python, un servicio FastAPI, la interfaz Streamlit, el generador de datos sintéticos, las pruebas automatizadas y la capa analítica en DuckDB. La interfaz compara la búsqueda léxica, basada en las palabras de la consulta, con la búsqueda híbrida, que combina esa puntuación con la popularidad de compras.

El sistema también sugiere términos de búsqueda y recomienda productos mediante un grafo que conecta artículos comprados juntos. Los informes de evaluación y las pruebas de rendimiento vinculan la interfaz con mediciones guardadas y reproducibles. La demo interactiva se ejecuta localmente con Docker Compose.

## Cómo funciona el sistema

Un índice invertido relaciona palabras con los productos correspondientes, evitando recorrer todo el catálogo en cada consulta. BM25 puntúa cuánto coincide el texto de cada producto con la búsqueda. La estrategia híbrida añade una señal de popularidad de compras. Ambas aplican los mismos filtros de disponibilidad, categoría y precio.

Las estructuras de apoyo incluyen un hash map para consultar el catálogo, un trie para completar prefijos de búsqueda, un heap limitado para seleccionar los K mejores resultados y una caché LRU que conserva resultados usados recientemente. La popularidad y las relaciones entre productos utilizan únicamente pedidos completos de entrenamiento anteriores a una fecha de corte, manteniendo las compras futuras fuera de esas señales.

La API carga una versión verificada de los datos al iniciar. Los resultados mostrados reciben identificadores para vincular cada clic con lo que la persona realmente vio. Un registro de eventos JSONL, al que solo se añaden registros, evita que los reintentos y reinicios cuenten el mismo evento dos veces. DuckDB organiza consultas, productos mostrados y compras en tablas analíticas con definiciones explícitas de lo que representa cada fila y de su origen.

## Resultados y validación

En el commit de referencia, GitHub Actions aprobó 76 pruebas en Ubuntu y 76 en Windows. Estas pruebas validan el comportamiento de la implementación; la relevancia y el rendimiento proceden de ejecuciones guardadas por separado.

La prueba pequeña, llamada `tiny`, contenía 11 plantillas distintas de consulta. La búsqueda léxica y la híbrida alcanzaron **0,900 NDCG@10**. Esta métrica mide cuánto se acercan los diez primeros resultados al orden ideal de relevancia, dando más peso a los productos útiles en las primeras posiciones; 1 representa el ideal. Las consultas sin productos relevantes se excluyen del promedio y se informan por separado. El empate muestra que la estrategia híbrida no aportó una ventaja medida de relevancia en esta prueba pequeña.

En la prueba mayor, llamada `demo`, el **HitRate@10 de las recomendaciones fue cero en 577 sesiones elegibles**. La métrica es la proporción de sesiones en las que al menos una compra posterior elegible apareció entre las diez primeras recomendaciones. Ninguna sesión cumplió esa condición. El resultado no demuestra una calidad útil de las recomendaciones bajo este protocolo y requiere investigación antes de cualquier implantación.

La prueba local de rendimiento del perfil `demo` midió **p95 de recuperación de 205,274 ms para el recorrido del catálogo y 2,089 ms para el índice invertido**, después del calentamiento y con salidas equivalentes. El p95 es el tiempo hasta el cual terminó el 95% de las solicitudes medidas; el calentamiento prepara la ejecución antes de medir. El resultado cubre la recuperación de productos en la máquina y la carga documentadas, sin representar la carga completa de la página. La ordenación completa fue más rápida que la selección con heap en esa carga, mientras el heap asignó menos memoria. Los informes guardados registran hardware, entradas y protocolo de medición.

## Qué mostró el experimento simulado

Un simulador A/B opcional mantiene a cada usuario sintético en el mismo grupo de búsqueda léxica o híbrida. La métrica primaria es la proporción de usuarios asignados que realizan al menos una compra en una ventana fija. Los usuarios inactivos permanecen en el denominador, evitando que un grupo parezca mejor simplemente por excluir a quienes nunca buscaron.

La diferencia medida fue de **+0,17 puntos porcentuales**, con un **intervalo de confianza del 95% entre −1,64 y +1,99 puntos**. El intervalo incluye tanto una caída como un aumento, y ningún grupo alcanzó la muestra planificada. Por tanto, el experimento no aporta evidencia clara de que la estrategia híbrida mejore la conversión en compras. Los resultados son simulados y no representan impacto observado en clientes.

## Decisiones de diseño y correcciones

Mantuve la comprobación de equivalencia de resultados antes de comparar tiempos, para evitar que una aparente mejora de velocidad proviniera de devolver una respuesta diferente. También conservé las estrategias de referencia al añadir extensiones opcionales. La corrección de errores tipográficos mejoró el conjunto controlado de errores, pero también devolvió productos para consultas sin artículos juzgados relevantes. La afinidad por categoría, que utiliza las categorías de compras anteriores del usuario, empató con la estrategia híbrida.

La primera ejecución remota de integración continua falló al instalar uv, la herramienta de dependencias, porque faltaba el checksum requerido para la versión fijada. Añadir los checksums oficiales para Linux y Windows corrigió la instalación. Fue una corrección del entorno; los resultados de evaluación siguen siendo evidencias separadas.

## Cómo interpretar los resultados

El catálogo repite tipos controlados de producto, el vocabulario evaluado es pequeño y las decisiones de exposición simulada influyen en la popularidad. Un índice más rápido, pruebas aprobadas y una interfaz funcional no establecen relevancia para clientes reales ni mejoras comerciales. El siguiente paso es utilizar un catálogo con licencia y consultas con juicios independientes de relevancia, seguido de validación con usuarios reales antes de tomar decisiones de implantación.

## Explorar el proyecto

El repositorio público contiene código, historial de integración continua, capturas y resultados documentados. El README explica cómo generar datos, repetir evaluaciones y pruebas de rendimiento, actualizar la capa analítica e iniciar la demo local con Docker Compose. La demo permanece local.
