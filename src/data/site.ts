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
      selectedIntro: 'Credit decisions, subscription economics, marketplace events and product discovery with inspectable data, logic and results.',
      scope: 'From raw data to a usable decision',
      other: 'Applied case studies',
      about: 'About',
      viewCase: 'Read case study',
      repository: 'Repository',
      liveDemo: 'Live demo',
      allWork: 'View all work',
    },
    scope: [
      { title: 'Define the contract', body: 'Set each metric’s level of detail, timing and owner before building the final result.' },
      { title: 'Test the reasoning', body: 'Reconcile balances, validate probabilities and encode business invariants as automated tests.' },
      { title: 'Deliver the decision', body: 'Expose the result through an auditable policy, dashboard or analytical model people can use.' },
    ],
    methodIntro: 'I connect three layers that often drift apart: the data contract, the analytical method and the operational decision. The work below makes each layer inspectable through tested metrics, explicit policy logic and usable interfaces.',
    aboutShort: 'I am an Associate Decision Scientist at Capgemini, working with a global insurance client and international teams. My background combines analytics engineering, decision science and applied statistics. I start by defining the decision and the cost of getting it wrong, then clarify the data, metric and evidence before optimizing the solution.',
    workIntro: 'Six complete projects covering credit policy, subscription revenue, event processing, promotion analysis, customer segmentation and personal-data ETL. Each case shows the product, its architecture, the decisions encoded and the evidence produced.',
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
      selectedIntro: 'Decisões de crédito, economia de assinaturas, eventos de marketplace e descoberta de produtos com dados, lógica e resultados verificáveis.',
      scope: 'Do dado bruto à decisão utilizável',
      other: 'Estudos de caso aplicados',
      about: 'Sobre',
      viewCase: 'Ver estudo de caso',
      repository: 'Repositório',
      liveDemo: 'Demo ao vivo',
      allWork: 'Ver todos os projetos',
    },
    scope: [
      { title: 'Definir o contrato', body: 'Estabelecer o nível de detalhe, o período e a responsabilidade de cada métrica antes de produzir o resultado.' },
      { title: 'Testar o raciocínio', body: 'Reconciliar saldos, validar probabilidades e transformar invariantes de negócio em testes automatizados.' },
      { title: 'Entregar a decisão', body: 'Apresentar o resultado em uma política, painel ou modelo analítico que possa ser auditado e usado.' },
    ],
    methodIntro: 'Conecto três camadas que muitas vezes se afastam: o contrato dos dados, o método analítico e a decisão operacional. Os projetos abaixo mostram cada camada com métricas testadas, regras explícitas e interfaces prontas para uso.',
    aboutShort: 'Sou Associate Decision Scientist na Capgemini e trabalho com um cliente global de seguros e equipes internacionais. Minha experiência reúne engenharia analítica, ciência de decisão e estatística aplicada. Começo definindo a decisão e o custo de errar; depois esclareço os dados, a métrica e a evidência antes de otimizar a solução.',
    workIntro: 'Seis projetos completos sobre crédito, receita recorrente, processamento de eventos, promoções, segmentação de clientes e ETL de dados pessoais. Cada estudo de caso apresenta o produto, a arquitetura, as decisões implementadas e as evidências geradas.',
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
      selectedIntro: 'Decisiones de crédito, economía de suscripciones, eventos de marketplace y descubrimiento de productos con datos, lógica y resultados verificables.',
      scope: 'Del dato bruto a una decisión utilizable',
      other: 'Casos aplicados',
      about: 'Sobre mí',
      viewCase: 'Leer caso',
      repository: 'Repositorio',
      liveDemo: 'Demo en vivo',
      allWork: 'Ver todos los proyectos',
    },
    scope: [
      { title: 'Definir el contrato', body: 'Establecer el nivel de detalle, el período y la responsabilidad de cada métrica antes de producir el resultado.' },
      { title: 'Probar el razonamiento', body: 'Reconciliar saldos, validar probabilidades y convertir invariantes de negocio en pruebas automatizadas.' },
      { title: 'Entregar la decisión', body: 'Presentar el resultado mediante una política, un panel o un modelo analítico que pueda auditarse y utilizarse.' },
    ],
    methodIntro: 'Conecto tres capas que suelen separarse: el contrato de datos, el método analítico y la decisión operativa. Los proyectos muestran cada capa con métricas probadas, reglas explícitas e interfaces listas para usar.',
    aboutShort: 'Trabajo como Associate Decision Scientist en Capgemini con un cliente global de seguros y equipos internacionales. Mi experiencia combina ingeniería analítica, ciencia de decisiones y estadística aplicada. Comienzo definiendo la decisión y el costo de equivocarse; después aclaro los datos, la métrica y la evidencia antes de optimizar la solución.',
    workIntro: 'Seis proyectos completos sobre crédito, ingresos recurrentes, procesamiento de eventos, promociones, segmentación de clientes y ETL de datos personales. Cada caso presenta el producto, la arquitectura, las decisiones implementadas y la evidencia generada.',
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
  question: string;
  evidence: string[];
}>> = {
  en: [
    { slug: 'thin-file-credit-decision-engine', number: '01', role: 'Decision Science', title: 'Credit Risk Modeling & Decision Policy', question: 'Who should be approved, at what first-loan size, and when is extra verification worth the friction?', evidence: ['Out-of-time validation', 'Probability calibration', 'Expected-value decisions'] },
    { slug: 'commerce-discovery-lab', number: '02', role: 'Search & Decision Science', title: 'Search Relevance & A/B Testing', question: 'How can a store help people find relevant products and measure whether a search change helps?', evidence: ['Search and recommendations', 'Relevance evaluation', 'Simulated A/B test'] },
    { slug: 'subscription-analytics-dbt', number: '03', role: 'Analytics Engineering', title: 'Recurring Revenue & Retention Analytics', question: 'Can Finance and Product trust recurring-revenue and retention reports as data changes?', evidence: ['MRR and NRR modeling in dbt', 'Cohort retention', 'Revenue reconciliation'] },
    { slug: 'marketplace-event-lakehouse', number: '04', role: 'Data Engineering', title: 'Event Pipelines & Funnel Analytics', question: 'How do duplicated, late and out-of-order events become trustworthy funnel and revenue metrics?', evidence: ['Incremental processing in PySpark', 'Late and duplicate events', 'Conversion funnels'] },
  ],
  'pt-br': [
    { slug: 'thin-file-credit-decision-engine', number: '01', role: 'Ciência de Decisão', title: 'Modelagem de Risco e Política de Crédito', question: 'Quem aprovar, qual primeiro limite oferecer e quando uma verificação extra compensa o atrito?', evidence: ['Validação temporal', 'Calibração de probabilidades', 'Decisões por valor esperado'] },
    { slug: 'commerce-discovery-lab', number: '02', role: 'Busca e Ciência de Decisão', title: 'Relevância de Busca e Teste A/B', question: 'Como uma loja pode ajudar a encontrar produtos relevantes e medir se uma mudança na busca melhora a experiência?', evidence: ['Busca e recomendações', 'Avaliação de relevância', 'Teste A/B simulado'] },
    { slug: 'subscription-analytics-dbt', number: '03', role: 'Engenharia Analítica', title: 'Receita Recorrente e Retenção', question: 'Finanças e Produto podem confiar nos relatórios de receita recorrente e retenção quando os dados mudam?', evidence: ['Modelagem de MRR e NRR em dbt', 'Retenção por coorte', 'Reconciliação de receita'] },
    { slug: 'marketplace-event-lakehouse', number: '04', role: 'Engenharia de Dados', title: 'Pipelines de Eventos e Análise de Funil', question: 'Como eventos duplicados, atrasados e fora de ordem viram métricas confiáveis de funil e receita?', evidence: ['Processamento incremental em PySpark', 'Eventos atrasados e duplicados', 'Funis de conversão'] },
  ],
  es: [
    { slug: 'thin-file-credit-decision-engine', number: '01', role: 'Ciencia de Decisiones', title: 'Modelado de Riesgo y Política de Crédito', question: '¿A quién aprobar, qué primer límite ofrecer y cuándo una verificación adicional compensa la fricción?', evidence: ['Validación temporal', 'Calibración de probabilidades', 'Decisiones por valor esperado'] },
    { slug: 'commerce-discovery-lab', number: '02', role: 'Búsqueda y Ciencia de Decisiones', title: 'Relevancia de Búsqueda y Pruebas A/B', question: '¿Cómo puede una tienda ayudar a encontrar productos relevantes y medir si un cambio en la búsqueda mejora la experiencia?', evidence: ['Búsqueda y recomendaciones', 'Evaluación de relevancia', 'Prueba A/B simulada'] },
    { slug: 'subscription-analytics-dbt', number: '03', role: 'Ingeniería Analítica', title: 'Ingresos Recurrentes y Retención', question: '¿Finanzas y Producto pueden confiar en los informes de ingresos recurrentes y retención cuando cambian los datos?', evidence: ['Modelado de MRR y NRR en dbt', 'Retención por cohortes', 'Conciliación de ingresos'] },
    { slug: 'marketplace-event-lakehouse', number: '04', role: 'Ingeniería de Datos', title: 'Pipelines de Eventos y Análisis de Embudos', question: '¿Cómo convertir eventos duplicados, tardíos y desordenados en métricas confiables de embudo e ingresos?', evidence: ['Procesamiento incremental con PySpark', 'Eventos tardíos y duplicados', 'Embudos de conversión'] },
  ],
};

export const otherProjects: Record<Locale, Array<{ slug: CaseSlug; title: string; body: string; evidence: string }>> = {
  en: [
    { title: 'Promotion Analytics & Experiment Design', body: 'Compares Starbucks offers and proposes a controlled experiment to measure incremental margin.', evidence: 'Offer attribution · Incremental margin', slug: 'starbucks-promo-effectiveness-analysis' },
    { title: 'Customer Segmentation & Campaign Strategy', body: 'Groups retail customers by purchase behavior and prioritizes campaign actions by expected net value.', evidence: 'RFM segmentation · Campaign prioritization', slug: 'retailer-segmentation-rfm-clustering' },
    { title: 'API Ingestion & Data Reliability', body: 'Feeds a workout dashboard from the Hevy API and keeps the last complete dataset available if a refresh fails.', evidence: 'API ingestion · Safe data refresh', slug: 'hevy-workout-etl-pipeline' },
    { title: 'Subscription Pricing & Payment Forecasting', body: 'Explains changes in subscription payments, evaluates a forecast and proposes a renewal experiment.', evidence: 'Price, volume and mix · Renewal experiment design', slug: 'monetization-strategy-lab' },
  ],
  'pt-br': [
    { title: 'Análise de Promoções e Desenho de Experimentos', body: 'Compara ofertas da Starbucks e propõe um experimento controlado para medir a margem incremental.', evidence: 'Atribuição de ofertas · Margem incremental', slug: 'starbucks-promo-effectiveness-analysis' },
    { title: 'Segmentação de Clientes e Estratégia de Campanhas', body: 'Agrupa clientes do varejo pelo comportamento de compra e prioriza ações de campanha pelo retorno líquido esperado.', evidence: 'Segmentação RFM · Priorização de campanhas', slug: 'retailer-segmentation-rfm-clustering' },
    { title: 'Ingestão de API e Confiabilidade de Dados', body: 'Alimenta um painel de treinos com a API do Hevy e preserva os últimos dados completos se uma atualização falhar.', evidence: 'Ingestão via API · Recuperação de falhas', slug: 'hevy-workout-etl-pipeline' },
    { title: 'Pricing de Assinaturas e Previsão de Pagamentos', body: 'Explica a variação dos pagamentos de assinatura, avalia a previsão e propõe um experimento de renovação.', evidence: 'Preço, volume e mix · Desenho de experimento de renovação', slug: 'monetization-strategy-lab' },
  ],
  es: [
    { title: 'Análisis de Promociones y Diseño de Experimentos', body: 'Compara ofertas de Starbucks y propone un experimento controlado para medir el margen incremental.', evidence: 'Atribución de ofertas · Margen incremental', slug: 'starbucks-promo-effectiveness-analysis' },
    { title: 'Segmentación de Clientes y Estrategia de Campañas', body: 'Agrupa clientes minoristas por comportamiento de compra y prioriza acciones de campaña según el valor neto esperado.', evidence: 'Segmentación RFM · Priorización de campañas', slug: 'retailer-segmentation-rfm-clustering' },
    { title: 'Ingesta de API y Fiabilidad de Datos', body: 'Alimenta un panel de entrenamientos desde la API de Hevy y conserva los últimos datos completos si una actualización falla.', evidence: 'Ingesta vía API · Recuperación ante fallos', slug: 'hevy-workout-etl-pipeline' },
    { title: 'Precios de Suscripción y Pronóstico de Pagos', body: 'Explica la variación de los pagos de suscripción, evalúa el pronóstico y propone un experimento de renovación.', evidence: 'Precio, volumen y mezcla · Diseño de experimento de renovación', slug: 'monetization-strategy-lab' },
  ],
};
