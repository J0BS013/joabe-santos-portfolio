---
locale: es
slug: commerce-discovery-lab
order: 2
title: Commerce Discovery Lab
eyebrow: Search & Decision Science
description: "Un sistema de descubrimiento de productos sintéticos que conecta estructuras de búsqueda, ranking, recomendaciones y métricas explícitas."
role: "Ingeniería de búsqueda · evaluación · analytics"
year: 2026
dataKind: synthetic
dataLabel: "Catálogo sintético con semilla explícita"
question: "¿Cómo afectan los índices y el ranking a la relevancia, el coste computacional y las decisiones de producto?"
repoUrl: https://github.com/J0BS013/commerce-discovery-lab
image: /images/projects/commerce-discovery-lab.png
socialImage: /social/commerce-discovery-lab.png
imageAlt: Commerce Discovery Lab interface comparing lexical and hybrid search results.
sourceCommit: 9b6e7dfe5d69f380fb559e6144b2c6a25313bd6b
evidence:
  - label: "Validación"
    value: "76 pruebas aprobadas"
  - label: "Recuperación"
    value: "Candidatos equivalentes"
  - label: "Experimento"
    value: "A/B simulado por usuario"
scope:
  - "Datos sintéticos y mediciones locales; la demo se ejecuta localmente."
---

## Decisión y contexto

Commerce Discovery Lab conecta algoritmos de descubrimiento con evaluación reproducible y analítica de producto. Construí el sistema con asistencia de IA para programación, incluyendo motor Python, API, interfaz Streamlit, datos sintéticos, pruebas y contratos analíticos.

## Enfoque

El núcleo implementa catálogo hash map, índice invertido, BM25, trie de autocompletado, selección Top-K con heap, caché LRU y un grafo de productos comprados juntos. La búsqueda por recorrido y la indexada comparten la semántica y los filtros de stock, categoría y precio. Popularidad y coocurrencia usan pedidos completos anteriores al corte temporal.

FastAPI carga el snapshot al iniciar. Las exposiciones reciben identificadores y los clics referencian los productos mostrados. El registro JSONL conserva la idempotencia entre reintentos y reinicios. DuckDB materializa hechos y marts con granularidad y origen explícitos.

## Evidencia medida

GitHub Actions aprobó 76 pruebas en Ubuntu y 76 en Windows en el commit de referencia. Las 11 consultas del test tiny dieron 0,900 NDCG@10 tanto para lexical como para híbrido. En demo, HitRate@10 de recomendaciones fue cero en 577 sesiones elegibles.

El benchmark local demo midió p95 en caliente de 205,274 ms para recorrido y 2,089 ms para índice invertido con salidas equivalentes. La ordenación completa fue más rápida que el heap en esa carga, mientras el heap asignó menos memoria. Los informes incluyen hardware, entradas y protocolo.

## Experimento y correcciones

El simulador opcional asigna usuarios sintéticos mediante hash estable. La métrica primaria cuenta compras por usuario asignado en una ventana fija, incluidos los inactivos. La diferencia fue de +0,17 puntos porcentuales, con IC del 95% entre −1,64 y +1,99 puntos. Ningún grupo alcanzó la muestra planificada.

La primera CI remota falló al instalar uv por falta del checksum de la versión fijada. Se corrigió con checksums oficiales para Linux y Windows. La corrección de errores tipográficos mejoró el conjunto controlado, pero también devolvió productos para consultas sin positivos juzgados. La afinidad por categoría empató con el híbrido.

## Limitaciones y reproducción local

El catálogo repite tipos controlados y la exposición simulada sesga la popularidad. Las mediciones describen ese protocolo y no demuestran efectos comerciales en producción.

El README explica cómo generar datos, evaluar, medir rendimiento, actualizar analytics e iniciar Docker Compose. La demo interactiva permanece local. El código, CI, capturas y resultados documentados son públicos.

## Próximo paso

Usar un catálogo con licencia y consultas juzgadas independientemente para comprobar los resultados en una carga más amplia.
