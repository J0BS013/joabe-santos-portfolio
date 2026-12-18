---
locale: pt-br
slug: commerce-discovery-lab
order: 2
title: Commerce Discovery Lab
eyebrow: Search & Decision Science
description: "Um sistema de descoberta de produtos sintéticos que conecta estruturas de busca, ranking, recomendações e métricas explícitas de produto."
role: "Engenharia de busca · avaliação · analytics"
year: 2026
dataKind: synthetic
dataLabel: "Catálogo sintético com seed explícita"
question: "Como índices e estratégias de ranking afetam relevância, custo computacional e decisões de produto?"
repoUrl: https://github.com/J0BS013/commerce-discovery-lab
image: /images/projects/commerce-discovery-lab.png
socialImage: /social/commerce-discovery-lab.png
imageAlt: Commerce Discovery Lab interface comparing lexical and hybrid search results.
sourceCommit: 9b6e7dfe5d69f380fb559e6144b2c6a25313bd6b
evidence:
  - label: "Validação"
    value: "76 testes aprovados"
  - label: "Recuperação"
    value: "Candidatos equivalentes"
  - label: "Experimento"
    value: "A/B simulado por usuário"
scope:
  - "Dados sintéticos e medições locais; a demo roda localmente."
---

## Decisão e contexto

Commerce Discovery Lab conecta algoritmos de descoberta de produtos a avaliação reproduzível e analytics. Construí o sistema com assistência de IA para programação, incluindo motor Python, API, interface Streamlit, dados sintéticos, testes e contratos analíticos. O repositório documenta a implementação e suas escolhas.

## Abordagem

O núcleo implementa catálogo em hash map, índice invertido, BM25, trie de autocomplete, seleção Top-K com heap, cache LRU e grafo de produtos comprados juntos. A varredura e a recuperação indexada usam a mesma semântica e os mesmos filtros de estoque, categoria e preço. Popularidade e coocorrência usam pedidos completos anteriores ao corte temporal.

A API FastAPI carrega o snapshot na inicialização. Exposições de busca e recomendação recebem IDs próprios, e os cliques referenciam o produto exibido. O log JSONL preserva idempotência entre reenvios e reinícios. O DuckDB materializa fatos e marts com granularidade e origem explícitas.

## Evidências medidas

A CI do GitHub aprovou 76 testes em Ubuntu e 76 em Windows no commit de referência. O teste tiny tinha 11 consultas distintas. Lexical e híbrido mediram 0,900 NDCG@10. No perfil demo, o HitRate@10 das recomendações foi zero em 577 sessões elegíveis.

O benchmark local do perfil demo mediu p95 aquecido de 205,274 ms para varredura e 2,089 ms para índice invertido, com saídas equivalentes. A ordenação completa foi mais rápida que o heap nesse conjunto, enquanto o heap alocou menos memória. Os relatórios registram hardware, entradas e protocolo.

## Experimento e correções

O simulador opcional atribui usuários sintéticos ao lexical ou ao híbrido por hash estável. A métrica primária conta compras por usuário atribuído em uma janela fixa, incluindo usuários inativos. O resultado foi uma diferença de +0,17 ponto percentual, com IC de 95% entre −1,64 e +1,99 pontos. Nenhum grupo atingiu a amostra planejada.

A primeira CI remota falhou na instalação do uv por falta do checksum da versão fixada. A inclusão dos checksums oficiais para Linux e Windows resolveu a falha. A busca com correção de digitação melhorou o conjunto controlado de erros, mas também retornou itens em consultas sem positivos julgados. A afinidade por categoria empatou com o híbrido.

## Limitações e reprodução local

O catálogo repete tipos controlados de produto e a exposição simulada influencia a popularidade. Os resultados descrevem o protocolo sintético e não sustentam uma conclusão sobre conversão ou relevância em produção.

O README explica como gerar os dados, avaliar, executar benchmarks, atualizar analytics e iniciar o Docker Compose. A demo interativa permanece local. Código, CI, screenshots e resultados documentados estão disponíveis publicamente.

## Próximo passo

Usar um catálogo licenciado e julgamentos independentes de consultas para testar os resultados em um conjunto mais amplo.
