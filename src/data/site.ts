import type { Locale } from '../lib/i18n';

export const caseSlugs = [
  'thin-file-credit-decision-engine',
  'commerce-discovery-lab',
  'subscription-analytics-dbt',
  'marketplace-event-lakehouse',
  'starbucks-promo-effectiveness-analysis',
  'retailer-segmentation-rfm-clustering',
  'hevy-workout-etl-pipeline',
  'monetization-strategy-lab',
] as const;

export type CaseSlug = (typeof caseSlugs)[number];

export const projectLinks: Record<CaseSlug, { repo?: string; demo?: string }> = {
  'monetization-strategy-lab': {},
  'commerce-discovery-lab': { repo: 'https://github.com/J0BS013/commerce-discovery-lab' },
  'thin-file-credit-decision-engine': {
    repo: 'https://github.com/J0BS013/thin-file-credit-decision-engine',
    demo: 'https://thin-file-credit-decision.streamlit.app/',
  },
  'subscription-analytics-dbt': {
    repo: 'https://github.com/J0BS013/subscription-analytics-dbt',
    demo: 'https://subscription-analytics-dbt.streamlit.app/',
  },
  'marketplace-event-lakehouse': {
    repo: 'https://github.com/J0BS013/marketplace-event-lakehouse',
  },
  'starbucks-promo-effectiveness-analysis': {
    repo: 'https://github.com/J0BS013/starbucks-promo-effectiveness-analysis',
  },
  'retailer-segmentation-rfm-clustering': {
    repo: 'https://github.com/J0BS013/retailer-segmentation-rfm-clustering',
  },
  'hevy-workout-etl-pipeline': {
    repo: 'https://github.com/J0BS013/hevy-workout-etl-pipeline',
    demo: 'https://hevy-workout-dashboard-j0bs013.streamlit.app/',
  },
};

type Copy = {
  nav: { home: string; work: string; about: string; resume: string };
  skip: string;
  hero: {
    role: string;
    statement: string;
    detail: string;
    workCta: string;
    resumeCta: string;
  };
  sections: {
    selected: string;
    selectedIntro: string;
    scope: string;
    other: string;
    about: string;
    viewCase: string;
    repository: string;
    liveDemo: string;
    demoWakeNote: string;
    allWork: string;
  };
  scope: Array<{ title: string; body: string }>;
  methodIntro: string;
  aboutShort: string;
  workIntro: string;
  aboutTitle: string;
  aboutBody: string[];
  principlesTitle: string;
  principles: string[];
  timelineTitle: string;
  educationTitle: string;
  languagesTitle: string;
  languages: string;
  resumeTitle: string;
  resumeBody: string;
  resumeDownload: string;
  updated: string;
};

export const copy: Record<Locale, Copy> = {
  en: {
    nav: { home: 'Home', work: 'Work', about: 'About', resume: 'Résumé' },
    skip: 'Skip to content',
    hero: {
      role: 'Decision Scientist & Analytics Engineer',
      statement: 'I build data systems that people trust — and that actually get used.',
      detail: 'From metric definitions and reliable pipelines to experiments, risk models and business decisions.',
      workCta: 'View selected work',
      resumeCta: 'Download résumé',
    },
    sections: {
      selected: 'Selected work',
      selectedIntro: 'Explore how I evaluated credit approvals, tested product search, measured subscription retention and built marketplace conversion funnels.',
      scope: 'From raw data to a usable decision',
      other: 'Applied case studies',
      about: 'About',
      viewCase: 'Read case study',
      repository: 'Repository',
      liveDemo: 'Live demo',
      demoWakeNote: 'If Streamlit is asleep, click “Yes, get this app back up!” and wait for the demo to load.',
      allWork: 'View all work',
    },
    scope: [
      { title: 'Define the contract', body: 'Set each metric’s level of detail, timing and owner before building the final result.' },
      { title: 'Test the reasoning', body: 'Reconcile balances, validate probabilities and encode business invariants as automated tests.' },
      { title: 'Deliver the decision', body: 'Expose the result through an auditable policy, dashboard or analytical model people can use.' },
    ],
    methodIntro: 'I define the business decision first, then check whether the data and metrics can support it. Each case shows how I validated the result and where it can inform a decision.',
    aboutShort: 'I am an Associate Decision Scientist at Capgemini, working with a global insurance client and international teams. My background combines analytics engineering, decision science and applied statistics. I start by defining the decision and the cost of getting it wrong, then clarify the data, metric and evidence before optimizing the solution.',
    workIntro: `${caseSlugs.length} case studies on credit risk, e-commerce search, recurring revenue, event pipelines, promotions, customer segmentation, API integration and subscription pricing. See the business question, what I built and how I evaluated it.`,
    aboutTitle: 'Building evidence people can act on',
    aboutBody: [
      'I work at the intersection of analytics engineering, decision science and business strategy. Today I support a global insurance client at Capgemini, partnering with US-based product and business teams in English. Previously, I built data products and executive analytics for AB InBev’s BEES marketplace across Latin America.',
      'My preferred working style is deliberately explicit: define the decision, quantify the cost of being wrong, verify the data at the right level of detail, and reconcile the metric before optimizing a model or dashboard. That discipline has shaped projects ranging from subscription revenue and event pipelines to credit policy, segmentation and experimentation.',
      'I hold a specialization in Applied Statistics and a degree in Systems Analysis and Development. I enjoy translating technical constraints into decisions that business and engineering teams can inspect together.',
    ],
    principlesTitle: 'Working principles',
    principles: [
      'Start with the decision and the cost of error.',
      'Validate the level of detail, metric definition and reconciliation before optimization.',
      'Separate observed evidence, synthetic scenarios and causal claims.',
      'Keep assumptions and evidence boundaries next to the metric they qualify.',
    ],
    timelineTitle: 'Experience',
    educationTitle: 'Education',
    languagesTitle: 'Languages',
    languages: 'Portuguese — native · English — fluent · Spanish — intermediate',
    resumeTitle: 'Résumé',
    resumeBody: 'Experience building decision systems, analytical models and reliable data products across insurance, marketplace analytics and business intelligence.',
    resumeDownload: 'Download PDF résumé',
    updated: 'Updated October 2026',
  },
  'pt-br': {
    nav: { home: 'Início', work: 'Projetos', about: 'Sobre', resume: 'Currículo' },
    skip: 'Pular para o conteúdo',
    hero: {
      role: 'Decision Scientist & Analytics Engineer',
      statement: 'Construo sistemas de dados confiáveis que realmente apoiam decisões.',
      detail: 'Da definição de métricas e dos pipelines a experimentos, modelos de risco e decisões de negócio.',
      workCta: 'Ver projetos',
      resumeCta: 'Baixar currículo',
    },
    sections: {
      selected: 'Projetos selecionados',
      selectedIntro: 'Veja como avaliei aprovações de crédito, testei a busca de produtos, medi a retenção de assinaturas e construí funis de conversão de marketplace.',
      scope: 'Do dado bruto à decisão utilizável',
      other: 'Estudos de caso aplicados',
      about: 'Sobre',
      viewCase: 'Ver estudo de caso',
      repository: 'Repositório',
      liveDemo: 'Demo ao vivo',
      demoWakeNote: 'Se o Streamlit estiver em repouso, clique em “Yes, get this app back up!” e aguarde a demo carregar.',
      allWork: 'Ver todos os projetos',
    },
    scope: [
      { title: 'Definir o contrato', body: 'Estabelecer o nível de detalhe, o período e a responsabilidade de cada métrica antes de produzir o resultado.' },
      { title: 'Testar o raciocínio', body: 'Reconciliar saldos, validar probabilidades e transformar invariantes de negócio em testes automatizados.' },
      { title: 'Entregar a decisão', body: 'Apresentar o resultado em uma política, painel ou modelo analítico que possa ser auditado e usado.' },
    ],
    methodIntro: 'Primeiro defino a decisão de negócio. Depois verifico se os dados e as métricas podem sustentá-la. Cada case mostra como validei o resultado e em que decisão ele pode ajudar.',
    aboutShort: 'Sou Associate Decision Scientist na Capgemini e trabalho com um cliente global de seguros e equipes internacionais. Minha experiência reúne engenharia analítica, ciência de decisão e estatística aplicada. Começo definindo a decisão e o custo de errar; depois esclareço os dados, a métrica e a evidência antes de otimizar a solução.',
    workIntro: `${caseSlugs.length} estudos de caso sobre risco de crédito, busca no e-commerce, receita recorrente, pipelines de eventos, promoções, segmentação de clientes, integração via API e pricing de assinaturas. Veja o problema de negócio, o que construí e como avaliei a solução.`,
    aboutTitle: 'Transformando evidências em decisões',
    aboutBody: [
      'Atuo na interseção entre analytics engineering, decision science e estratégia de negócio. Hoje apoio um cliente global de seguros na Capgemini, trabalhando em inglês com times de produto e negócio dos Estados Unidos. Antes disso, construí produtos de dados e análises executivas para o marketplace BEES da AB InBev na América Latina.',
      'Minha forma de trabalhar é direta: definir a decisão, quantificar o custo de errar, conferir o nível de detalhe dos dados e reconciliar a métrica antes de otimizar um modelo ou painel. Essa disciplina orienta projetos de receita recorrente, eventos, política de crédito, segmentação e experimentação.',
      'Tenho pós-graduação em Estatística Aplicada e formação em Análise e Desenvolvimento de Sistemas. Gosto de traduzir restrições técnicas em decisões que negócio e engenharia consigam inspecionar juntos.',
    ],
    principlesTitle: 'Princípios de trabalho',
    principles: [
      'Começar pela decisão e pelo custo do erro.',
      'Validar o nível de detalhe, a definição da métrica e a reconciliação antes de otimizar.',
      'Separar evidência observada, cenários sintéticos e alegações causais.',
      'Manter premissas e alcance da evidência junto da métrica que elas qualificam.',
    ],
    timelineTitle: 'Experiência',
    educationTitle: 'Formação',
    languagesTitle: 'Idiomas',
    languages: 'Português — nativo · Inglês — fluente · Espanhol — intermediário',
    resumeTitle: 'Currículo',
    resumeBody: 'Experiência construindo sistemas de decisão, modelos analíticos e produtos de dados confiáveis em seguros, marketplace e business intelligence.',
    resumeDownload: 'Baixar currículo em PDF',
    updated: 'Atualizado em outubro de 2026',
  },
  es: {
    nav: { home: 'Inicio', work: 'Proyectos', about: 'Sobre mí', resume: 'Currículum' },
    skip: 'Saltar al contenido',
    hero: {
      role: 'Decision Scientist & Analytics Engineer',
      statement: 'Construyo sistemas de datos confiables que realmente ayudan a tomar decisiones.',
      detail: 'Desde la definición de métricas y los pipelines hasta los experimentos, los modelos de riesgo y las decisiones de negocio.',
      workCta: 'Ver proyectos',
      resumeCta: 'Descargar currículum',
    },
    sections: {
      selected: 'Proyectos seleccionados',
      selectedIntro: 'Explora cómo evalué aprobaciones de crédito, probé la búsqueda de productos, medí la retención de suscripciones y construí embudos de conversión para un marketplace.',
      scope: 'Del dato bruto a una decisión utilizable',
      other: 'Casos aplicados',
      about: 'Sobre mí',
      viewCase: 'Leer caso',
      repository: 'Repositorio',
      liveDemo: 'Demo en vivo',
      demoWakeNote: 'Si Streamlit está en reposo, haz clic en “Yes, get this app back up!” y espera a que se cargue la demo.',
      allWork: 'Ver todos los proyectos',
    },
    scope: [
      { title: 'Definir el contrato', body: 'Establecer el nivel de detalle, el período y la responsabilidad de cada métrica antes de producir el resultado.' },
      { title: 'Probar el razonamiento', body: 'Reconciliar saldos, validar probabilidades y convertir invariantes de negocio en pruebas automatizadas.' },
      { title: 'Entregar la decisión', body: 'Presentar el resultado mediante una política, un panel o un modelo analítico que pueda auditarse y utilizarse.' },
    ],
    methodIntro: 'Primero defino la decisión de negocio y luego compruebo si los datos y las métricas pueden sustentarla. Cada caso muestra cómo validé el resultado y qué decisión puede orientar.',
    aboutShort: 'Trabajo como Associate Decision Scientist en Capgemini con un cliente global de seguros y equipos internacionales. Mi experiencia combina ingeniería analítica, ciencia de decisiones y estadística aplicada. Comienzo definiendo la decisión y el costo de equivocarse; después aclaro los datos, la métrica y la evidencia antes de optimizar la solución.',
    workIntro: `${caseSlugs.length} estudios de caso sobre riesgo crediticio, búsqueda en comercio electrónico, ingresos recurrentes, pipelines de eventos, promociones, segmentación de clientes, integración mediante API y precios de suscripción. Cada caso muestra el problema de negocio, qué construí y cómo lo evalué.`,
    aboutTitle: 'Convertir evidencia en decisiones',
    aboutBody: [
      'Trabajo en la intersección de analytics engineering, decision science y estrategia de negocio. Hoy apoyo a un cliente global de seguros en Capgemini, colaborando en inglés con equipos de producto y negocio de Estados Unidos. Antes construí productos de datos y análisis ejecutivos para el marketplace BEES de AB InBev en América Latina.',
      'Mi forma de trabajar es directa: definir la decisión, cuantificar el costo de equivocarse, comprobar el nivel de detalle de los datos y reconciliar la métrica antes de optimizar un modelo o panel. Esa disciplina guía proyectos de ingresos recurrentes, eventos, política de crédito, segmentación y experimentación.',
      'Tengo una especialización en Estadística Aplicada y formación en Análisis y Desarrollo de Sistemas. Me interesa traducir restricciones técnicas en decisiones que negocio e ingeniería puedan inspeccionar juntos.',
    ],
    principlesTitle: 'Principios de trabajo',
    principles: [
      'Comenzar por la decisión y el costo del error.',
      'Validar el nivel de detalle, la definición de la métrica y la conciliación antes de optimizar.',
      'Separar evidencia observada, escenarios sintéticos y afirmaciones causales.',
      'Mantener los supuestos y el alcance de la evidencia junto a la métrica que califican.',
    ],
    timelineTitle: 'Experiencia',
    educationTitle: 'Formación',
    languagesTitle: 'Idiomas',
    languages: 'Portugués — nativo · Inglés — fluido · Español — intermedio',
    resumeTitle: 'Currículum',
    resumeBody: 'Experiencia construyendo sistemas de decisión, modelos analíticos y productos de datos confiables en seguros, marketplaces y business intelligence.',
    resumeDownload: 'Descargar currículum en PDF',
    updated: 'Actualizado en octubre de 2026',
  },
};

export const selectedProjects: Record<Locale, Array<{
  slug: CaseSlug;
  number: string;
  role: string;
  title: string;
  description: string;
  skills: string[];
}>> = {
  en: [
    { slug: 'thin-file-credit-decision-engine', number: '01', role: 'Decision Science', title: 'Credit Risk Modeling & Expected-Value Lending Decisions', description: 'Uses calibrated risk models and expected value to decide whom to approve, how much to lend and when to verify applicants with limited credit history in a simulated portfolio.', skills: ['Credit Risk', 'Risk Modeling', 'Credit Underwriting'] },
    { slug: 'commerce-discovery-lab', number: '02', role: 'Search & Decision Science', title: 'Search Relevance, Recommendations & A/B Testing', description: 'Evaluates whether shoppers can find more relevant products using offline search metrics and a simulated A/B test.', skills: ['Product Analytics', 'Search & Recommendations', 'A/B Testing (Simulation)'] },
    { slug: 'subscription-analytics-dbt', number: '03', role: 'Analytics Engineering', title: 'Recurring Revenue & Cohort Retention with dbt', description: 'Builds dbt models that explain changes in monthly recurring revenue and track how well each customer cohort retains revenue over time.', skills: ['dbt', 'MRR & NRR', 'Cohort Analysis'] },
    { slug: 'marketplace-event-lakehouse', number: '04', role: 'Data Engineering', title: 'PySpark Event Pipelines & Conversion Funnels', description: 'Builds a PySpark pipeline that handles late and duplicate events so marketplace teams can trust conversion funnels and revenue reports.', skills: ['PySpark', 'Delta Lake', 'Funnel Analysis'] },
  ],
  'pt-br': [
    { slug: 'thin-file-credit-decision-engine', number: '01', role: 'Ciência de Decisão', title: 'Risco de Crédito e Decisões por Valor Esperado', description: 'Usa modelos de risco calibrados e valor esperado para decidir quem aprovar, quanto emprestar e quando verificar candidatos com pouco histórico de crédito em uma carteira simulada.', skills: ['Risco de Crédito', 'Modelagem de Risco', 'Concessão de Crédito'] },
    { slug: 'commerce-discovery-lab', number: '02', role: 'Busca e Ciência de Decisão', title: 'Relevância de Busca, Recomendações e Teste A/B', description: 'Avalia se os clientes encontram produtos mais relevantes usando métricas de busca offline e um teste A/B simulado.', skills: ['Product Analytics', 'Busca e Recomendação', 'Teste A/B (Simulação)'] },
    { slug: 'subscription-analytics-dbt', number: '03', role: 'Engenharia Analítica', title: 'Receita Recorrente e Retenção por Coorte com dbt', description: 'Cria modelos em dbt que explicam variações na receita recorrente mensal e acompanham quanta receita cada coorte de clientes retém ao longo do tempo.', skills: ['dbt', 'MRR e NRR', 'Análise de Coortes'] },
    { slug: 'marketplace-event-lakehouse', number: '04', role: 'Engenharia de Dados', title: 'Pipelines de Eventos e Funis de Conversão com PySpark', description: 'Constrói um pipeline em PySpark que trata eventos atrasados e duplicados para que as equipes do marketplace possam confiar nos funis de conversão e nos relatórios de receita.', skills: ['PySpark', 'Delta Lake', 'Análise de Funil'] },
  ],
  es: [
    { slug: 'thin-file-credit-decision-engine', number: '01', role: 'Ciencia de Decisiones', title: 'Riesgo Crediticio y Decisiones por Valor Esperado', description: 'Usa modelos de riesgo calibrados y valor esperado para decidir a quién aprobar, cuánto prestar y cuándo verificar a solicitantes con poco historial crediticio en una cartera simulada.', skills: ['Riesgo Crediticio', 'Modelado de Riesgo', 'Otorgamiento de Crédito'] },
    { slug: 'commerce-discovery-lab', number: '02', role: 'Búsqueda y Ciencia de Decisiones', title: 'Relevancia de Búsqueda, Recomendaciones y Pruebas A/B', description: 'Evalúa si los compradores encuentran productos más relevantes mediante métricas de búsqueda sin conexión y una prueba A/B simulada.', skills: ['Analítica de Producto', 'Búsqueda y Recomendación', 'Pruebas A/B (Simulación)'] },
    { slug: 'subscription-analytics-dbt', number: '03', role: 'Ingeniería Analítica', title: 'Ingresos Recurrentes y Retención por Cohortes con dbt', description: 'Crea modelos con dbt que explican las variaciones en los ingresos recurrentes mensuales y muestran cuántos ingresos conserva cada cohorte de clientes a lo largo del tiempo.', skills: ['dbt', 'MRR y NRR', 'Análisis de Cohortes'] },
    { slug: 'marketplace-event-lakehouse', number: '04', role: 'Ingeniería de Datos', title: 'Pipelines de Eventos y Embudos de Conversión con PySpark', description: 'Construye un pipeline con PySpark que gestiona eventos tardíos y duplicados para que los equipos del marketplace puedan confiar en los embudos de conversión y los informes de ingresos.', skills: ['PySpark', 'Delta Lake', 'Análisis de Embudos'] },
  ],
};

export const otherProjects: Record<Locale, Array<{ slug: CaseSlug; title: string; body: string; skills: string[] }>> = {
  en: [
    { title: 'Promotion Analytics & Experiment Design', body: 'Links Starbucks purchases to offer exposures and designs a controlled experiment to test whether promotions generate incremental margin.', skills: ['Marketing Analytics', 'Campaign Attribution', 'Experiment Design'], slug: 'starbucks-promo-effectiveness-analysis' },
    { title: 'Customer Segmentation & Campaign Strategy', body: 'Segments retail customers by purchase behavior and prioritizes retention and reactivation campaigns by expected return after contact costs.', skills: ['CRM Analytics', 'RFM Segmentation', 'Lifecycle Marketing'], slug: 'retailer-segmentation-rfm-clustering' },
    { title: 'API Ingestion & Data Reliability', body: 'Builds an API ingestion pipeline that keeps the last complete workout history available when a dashboard refresh fails.', skills: ['Python ETL', 'REST APIs', 'Data Reliability'], slug: 'hevy-workout-etl-pipeline' },
    { title: 'Subscription Pricing & Payment Forecasting', body: 'Explains why subscription payments change by separating price, volume and mix, backtests weekly forecasts, and designs an experiment to evaluate a renewal offer.', skills: ['Pricing Analytics', 'Time Series Forecasting', 'Subscription Renewals'], slug: 'monetization-strategy-lab' },
  ],
  'pt-br': [
    { title: 'Análise de Promoções e Desenho de Experimentos', body: 'Relaciona compras da Starbucks às ofertas que os clientes receberam e desenha um experimento controlado para testar se as promoções geram margem incremental.', skills: ['Análise de Marketing', 'Atribuição de Campanhas', 'Desenho de Experimentos'], slug: 'starbucks-promo-effectiveness-analysis' },
    { title: 'Segmentação de Clientes e Estratégia de Campanhas', body: 'Segmenta clientes do varejo pelo comportamento de compra e prioriza campanhas de retenção e reativação pelo retorno esperado após descontar os custos de contato.', skills: ['CRM Analytics', 'Segmentação RFM', 'Marketing de Ciclo de Vida'], slug: 'retailer-segmentation-rfm-clustering' },
    { title: 'Ingestão de API e Confiabilidade de Dados', body: 'Constrói um pipeline de ingestão por API que mantém disponível o último histórico completo de treinos quando uma atualização do painel falha.', skills: ['ETL em Python', 'APIs REST', 'Confiabilidade de Dados'], slug: 'hevy-workout-etl-pipeline' },
    { title: 'Pricing de Assinaturas e Previsão de Pagamentos', body: 'Explica por que os pagamentos de assinatura variam ao separar preço, volume e mix, testa previsões semanais com dados históricos e desenha um experimento para avaliar uma oferta de renovação.', skills: ['Análise de Pricing', 'Previsão de Séries Temporais', 'Renovação de Assinaturas'], slug: 'monetization-strategy-lab' },
  ],
  es: [
    { title: 'Análisis de Promociones y Diseño de Experimentos', body: 'Vincula las compras en Starbucks con las ofertas que recibieron los clientes y diseña un experimento controlado para comprobar si las promociones generan margen incremental.', skills: ['Analítica de Marketing', 'Atribución de Campañas', 'Diseño de Experimentos'], slug: 'starbucks-promo-effectiveness-analysis' },
    { title: 'Segmentación de Clientes y Estrategia de Campañas', body: 'Segmenta a los clientes del comercio minorista por su comportamiento de compra y prioriza campañas de retención y reactivación según el retorno esperado tras descontar los costes de contacto.', skills: ['Analítica de CRM', 'Segmentación RFM', 'Marketing de Ciclo de Vida'], slug: 'retailer-segmentation-rfm-clustering' },
    { title: 'Ingesta de API y Fiabilidad de Datos', body: 'Construye un pipeline de ingesta mediante API que mantiene disponible el último historial completo de entrenamientos si falla una actualización del panel.', skills: ['ETL con Python', 'API REST', 'Fiabilidad de Datos'], slug: 'hevy-workout-etl-pipeline' },
    { title: 'Precios de Suscripción y Pronóstico de Pagos', body: 'Explica por qué varían los pagos de suscripción al separar precio, volumen y mezcla, valida pronósticos semanales con datos históricos y diseña un experimento para evaluar una oferta de renovación.', skills: ['Analítica de Precios', 'Pronóstico de Series Temporales', 'Renovación de Suscripciones'], slug: 'monetization-strategy-lab' },
  ],
};
