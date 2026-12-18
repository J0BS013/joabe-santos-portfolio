---
locale: pt-br
slug: commerce-discovery-lab
order: 2
title: Laboratório de Busca e Recomendação de Produtos
eyebrow: Busca e Ciência de Decisão
description: "Uma demo de busca e recomendação de produtos que compara relevância, tempo de resposta e compras simuladas com dados sintéticos reproduzíveis."
role: "Engenharia de busca · avaliação · analytics"
year: 2026
dataKind: synthetic
dataLabel: "Catálogo sintético com seed explícita"
question: "Como uma loja pode ajudar as pessoas a encontrar produtos relevantes e medir se uma mudança na busca melhora essa experiência?"
repoUrl: https://github.com/J0BS013/commerce-discovery-lab
image: /images/projects/commerce-discovery-lab.png
socialImage: /social/commerce-discovery-lab.png
imageAlt: Interface do Commerce Discovery Lab comparando resultados de busca lexical e híbrida.
sourceCommit: 9b6e7dfe5d69f380fb559e6144b2c6a25313bd6b
evidence:
  - label: "Validação"
    value: "76 testes aprovados"
  - label: "Recuperação"
    value: "Mesmos produtos encontrados"
  - label: "Experimento"
    value: "A/B simulado por usuário"
scope:
  - "Dados sintéticos e medições locais; a demo roda localmente."
---

## O que é este projeto

O Laboratório de Busca e Recomendação de Produtos, chamado Commerce Discovery Lab no repositório, é uma demo de busca e recomendação de produtos construída sobre o catálogo de uma loja sintética. A pessoa pode pesquisar, filtrar por categoria, preço e estoque, comparar duas formas de ordenar os resultados, abrir um produto e explorar recomendações relacionadas.

O projeto conecta essa experiência a uma pergunta prática: uma mudança na busca torna os produtos mais rápidos de encontrar, mais relevantes para a consulta ou mais propensos a gerar uma compra? Cada pergunta é avaliada separadamente, com dados reproduzíveis, medições locais de desempenho e um experimento simulado.

## O problema de produto

Uma loja precisa decidir quais produtos mostrar primeiro. As palavras da consulta são um sinal; o histórico de compras é outro. Acrescentar esse histórico pode mudar a ordem sem melhorar a relevância. Uma busca mais rápida também pode devolver os mesmos produtos sem mudar o comportamento de compra.

Construí o laboratório para permitir a inspeção dessas diferenças. O catálogo, a atividade e os resultados de compra são sintéticos, portanto as conclusões descrevem esse ambiente controlado.

## O que construí

Com assistência de IA para programação, construí o motor de busca em Python, um serviço FastAPI, a interface Streamlit, o gerador de dados sintéticos, os testes automatizados e a camada analítica em DuckDB. A interface compara a busca lexical, baseada nas palavras da consulta, com a busca híbrida, que combina essa pontuação com a popularidade de compras.

O sistema também sugere termos de busca e recomenda produtos usando um grafo que conecta itens comprados juntos. Relatórios de avaliação e testes de desempenho ligam a interface a medições salvas e reproduzíveis. A demo interativa roda localmente com Docker Compose.

## Como o sistema funciona

Um índice invertido relaciona palavras aos produtos correspondentes, evitando percorrer todo o catálogo a cada consulta. O BM25 pontua o quanto o texto de cada produto corresponde à busca. A estratégia híbrida acrescenta um sinal de popularidade de compras. As duas respeitam os mesmos filtros de estoque, categoria e preço.

As estruturas de apoio incluem um hash map para consultar o catálogo, uma trie para completar prefixos de busca, um heap limitado para selecionar os K melhores resultados e um cache LRU que guarda resultados usados recentemente. Popularidade e relações entre produtos usam apenas pedidos completos de treino anteriores a uma data de corte, mantendo compras futuras fora desses sinais.

A API carrega uma versão verificada dos dados na inicialização. Os resultados exibidos recebem identificadores para que cada clique possa ser ligado ao que a pessoa realmente viu. Um registro de eventos JSONL, que só recebe novos registros, impede que reenvios e reinícios contem o mesmo evento duas vezes. O DuckDB organiza consultas, produtos exibidos e compras em tabelas analíticas com definição explícita do que cada linha representa e de sua origem.

## Resultados e validação

No commit de referência, o GitHub Actions aprovou 76 testes em Ubuntu e 76 em Windows. Esses testes validam o comportamento da implementação; relevância e desempenho vêm de execuções salvas separadamente.

O teste pequeno, chamado `tiny`, tinha 11 modelos distintos de consulta. Busca lexical e híbrida alcançaram **0,900 NDCG@10**. Essa métrica mede o quanto os dez primeiros resultados se aproximam da ordem ideal de relevância, dando mais peso a produtos úteis nas primeiras posições; 1 representa o ideal. Consultas sem produtos relevantes ficam fora da média e são reportadas separadamente. O empate mostra que o híbrido não trouxe vantagem medida de relevância nesse teste pequeno.

No teste maior, chamado `demo`, o **HitRate@10 das recomendações foi zero em 577 sessões elegíveis**. A métrica é a proporção de sessões em que pelo menos uma compra posterior elegível apareceu entre as dez primeiras recomendações. Nenhuma sessão atendeu a essa condição. O resultado não demonstra qualidade útil das recomendações nesse protocolo e exige investigação antes de qualquer implantação.

O teste de desempenho local do perfil `demo` mediu **p95 de recuperação de 205,274 ms para varredura do catálogo e 2,089 ms para índice invertido**, após aquecimento e com saídas equivalentes. O p95 é o tempo até o qual 95% das requisições medidas terminaram; o aquecimento prepara a execução antes da medição. O resultado cobre a recuperação de produtos na máquina e na carga documentadas, sem representar o carregamento completo da página. A ordenação completa foi mais rápida que a seleção por heap nessa carga, enquanto o heap alocou menos memória. Os relatórios salvos registram hardware, entradas e protocolo de medição.

## O que o experimento simulado mostrou

Um simulador A/B opcional mantém cada usuário sintético no mesmo grupo de busca lexical ou híbrida. A métrica primária é a proporção dos usuários atribuídos que fazem pelo menos uma compra em uma janela fixa. Usuários inativos permanecem no denominador, impedindo que um grupo pareça melhor apenas por excluir quem nunca pesquisou.

A diferença medida foi de **+0,17 ponto percentual**, com **intervalo de confiança de 95% entre −1,64 e +1,99 pontos**. O intervalo inclui tanto queda quanto aumento, e nenhum grupo atingiu a amostra planejada. O experimento, portanto, não fornece evidência clara de que o híbrido melhora a conversão em compras. Os resultados são simulados e não representam impacto observado em clientes.

## Decisões de design e correções

Mantive a verificação de equivalência dos resultados antes de comparar tempos, para impedir que uma melhora aparente de velocidade viesse de devolver uma resposta diferente. Também preservei as estratégias de referência ao adicionar extensões opcionais. A correção de digitação melhorou o conjunto controlado de erros, mas também retornou produtos para consultas sem itens julgados relevantes. A afinidade por categoria, que usa as categorias de compras anteriores do usuário, empatou com o híbrido.

A primeira execução remota de integração contínua falhou ao instalar o uv, a ferramenta de dependências, porque faltava o checksum exigido para a versão fixada. A inclusão dos checksums oficiais para Linux e Windows corrigiu a instalação. Essa foi uma correção do ambiente; os resultados de avaliação continuam sendo evidências separadas.

## Como interpretar os resultados

O catálogo repete tipos controlados de produto, o vocabulário avaliado é pequeno e as escolhas de exposição simulada influenciam a popularidade. Um índice mais rápido, testes aprovados e uma interface funcional não estabelecem relevância para clientes reais nem ganhos comerciais. O próximo passo é usar um catálogo licenciado e consultas com julgamentos independentes de relevância, seguidos de validação com usuários reais antes de decisões de implantação.

## Explore o projeto

O repositório público contém código, histórico da integração contínua, capturas de tela e resultados documentados. O README explica como gerar os dados, repetir avaliações e testes de desempenho, atualizar a camada analítica e iniciar a demo local com Docker Compose. A demo permanece local.
