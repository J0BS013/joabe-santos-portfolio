---
locale: pt-br
slug: monetization-strategy-lab
order: 8
title: Laboratório de Monetização
eyebrow: "Análise de Pricing"
description: "Um laboratório de pricing de assinaturas que explica a variação dos pagamentos, avalia previsões em semanas separadas para validação e ajuda a planejar um experimento de renovação."
role: "Métricas financeiras · previsão · desenho experimental"
year: 2026
dataKind: restricted
dataLabel: "Dados autorizados da competição KKBox, analisados localmente"
question: "O que mudou nos pagamentos de assinatura e qual oferta de renovação vale testar?"
repoUrl: https://github.com/J0BS013/monetization-strategy-lab
sourceCommit: 51efa816bd86383a99f8b7f0ff107caeabbe0089
evidence:
  - label: "Reconciliação financeira"
    value: "Origem e indicadores conciliados"
  - label: "Avaliação de previsão"
    value: "4 semanas reservadas"
  - label: "Validação automatizada"
    value: "69 testes aprovados"
scope:
  - "Análise histórica local. A evidência publicada cobre o método, a reconciliação e os testes."
---

## O que é este projeto

No fechamento do mês, um time de Pricing pode ver os pagamentos subirem e ainda precisar decidir o que investigar. Os clientes compraram mais tempo de assinatura? Migraram para outros planos? Ou passaram a pagar mais por uma quantidade comparável de serviço? Cada resposta leva a uma investigação diferente.

Construí o Monetization Strategy Lab para acompanhar esse raciocínio do fechamento até o desenho de um experimento. O painel reúne pagamentos reconciliados, uma decomposição de preço, volume e mix, previsões semanais e um simulador de ofertas de renovação. Usei transações históricas autorizadas da competição KKBox em ambiente local.

## O que conta como volume numa assinatura?

Contar transações pode induzir ao erro. Quem passa de um plano de 30 dias para um de 90 compra mais tempo de serviço em uma única transação. Modelei o volume como **dias nominais de plano comprados, divididos por 30**, e o preço unitário como o valor pago por essa unidade. A medida permite comparar durações e mantém visível o que a transação representa.

Comparei meses completos e agrupei as transações por faixa de duração e método de pagamento. Entre segmentos presentes nos dois meses, a decomposição calcula primeiro quanto mudou o volume total, depois o efeito de mudar a participação dos segmentos e, por fim, a diferença no preço unitário observado. Entradas e saídas de segmentos, além da variação dos pagamentos fora do recorte principal, completam a ponte. O total dos componentes fecha com a variação dos pagamentos registrados.

A diferença entre preço listado e preço pago ajuda a escolher onde investigar. Uma mudança no preço observado também pode refletir diferenças nas ofertas, nas condições de pagamento ou nas pessoas que compraram. O histórico detalha o movimento e orienta a hipótese que vale testar.

<figure class="project-figure monetization-preview">
  <a href="/joabe-santos-portfolio/images/projects/monetization-pricing-preview.jpg"><img src="/joabe-santos-portfolio/images/projects/monetization-pricing-preview.jpg" alt="Tela Pricing Intelligence com os componentes volume, mix e preço e os valores ocultos." width="1280" height="601" loading="lazy" decoding="async" style="display:block; width:100%; height:auto;"></a>
  <figcaption>Pricing Intelligence. A prévia mostra os componentes da decomposição com os valores da competição ocultos.</figcaption>
</figure>

## Como avaliei a previsão

Comparei três referências para pagamentos semanais: repetir o último valor observado, usar a média das quatro semanas anteriores e ajustar uma tendência amortecida pelo método de Holt. Repeti o exercício em vários cortes do histórico, usando apenas as semanas disponíveis em cada corte. Reservei as **quatro semanas finais** para avaliar a escolha em um período separado.

A seleção exige que um modelo mais elaborado reduza o erro de validação em relação à alternativa mais simples. O painel mostra o erro absoluto em moeda, o erro relativo ao volume de pagamentos e a direção do erro. Intervalos aparecem quando há desvios históricos comparáveis suficientes para estimá-los. Assim, quem usa a previsão consegue avaliar tanto a referência de planejamento quanto o tamanho das surpresas que ela deixou passar.

## Um pagamento pode ser válido com a renovação em aberto

Dois registros no mesmo dia podem deixar ambígua a ordem de mudanças na assinatura. O pagamento ainda pode pertencer ao fechamento financeiro. Na retenção, preservei esses casos como **desconhecidos** e separei as oportunidades que ainda não completaram a janela de 30 dias. Isso torna explícito quantas oportunidades sustentam a taxa divulgada no painel.

Cruzei a proxy de churn com os rótulos oficiais nos casos comparáveis. As transações disponíveis terminam em março de 2017. Um vencimento no fim de março precisaria de observação até abril para completar a janela usada no projeto. Os cortes originais de geração dos rótulos também seguem sem confirmação. A auditoria registra a cobertura da comparação e os motivos de exclusão. [Catálogo oficial da KKBox](https://www.kaggle.com/competitions/kkbox-churn-prediction-challenge/data)

## Qual teste de renovação eu faria?

O simulador parte de um mês completo e mostra quanto o resultado muda com o preço e a resposta assumida da demanda. Ele ajuda a discutir quanta perda de exposição eliminaria o ganho esperado de um aumento. Essa sensibilidade define quais premissas precisam ser verificadas com um teste.

Eu sortearia usuários elegíveis entre a oferta atual e uma versão alternativa antes da exposição. A métrica principal seria **pagamentos por usuário elegível**, incluindo quem recebe a oferta e não compra. A taxa de renovação funcionaria como limite para a decisão. Antes de iniciar, alinharia com Finanças e Retenção o ganho mínimo relevante, a perda máxima aceitável e a janela de acompanhamento. O case entrega o desenho do experimento.

<figure class="project-figure monetization-preview">
  <a href="/joabe-santos-portfolio/images/projects/monetization-scenario-preview.jpg"><img src="/joabe-santos-portfolio/images/projects/monetization-scenario-preview.jpg" alt="Scenario Lab com controles de preço e elasticidade e matriz de sensibilidade teórica." width="1280" height="720" loading="lazy" decoding="async" style="display:block; width:100%; height:auto;"></a>
  <figcaption>Scenario Lab. As cores mostram a resposta da fórmula a premissas hipotéticas de preço e elasticidade, com perda adicional de exposição igual a zero.</figcaption>
</figure>

## Construção e validação

Implementei a ingestão em Python, as métricas e checagens em dbt sobre DuckDB, a avaliação estatística e o painel de seis páginas em Streamlit. Cada atualização escreve em um banco separado e só o torna disponível ao painel depois das verificações. Uma execução com falha preserva a última versão aprovada.

Em escala real, uma das verificações de duplicidade excedeu a memória disponível. Dividi a checagem em partições por chave para manter a comparação exata. Concluí duas atualizações com os mesmos dados e confirmei a igualdade dos principais totais financeiros. Os **69 testes automatizados** cobrem regras como reconciliação, cortes temporais e maturidade das renovações. A integração contínua usa registros fictícios pequenos e isolados.

O repositório público reúne código, testes e instruções para reproduzir a execução. A análise detalhada e o memorando com números da competição ficam no ambiente autorizado. [Documentação de métricas](https://github.com/J0BS013/monetization-strategy-lab/blob/main/docs/metric_dictionary.md) · [Registro de validação](https://github.com/J0BS013/monetization-strategy-lab/blob/main/docs/real_data_execution.md)
