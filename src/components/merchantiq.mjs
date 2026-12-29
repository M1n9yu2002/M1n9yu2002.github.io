import {escapeHTML as e} from './utils.mjs';
import {casePage, detailList} from './case-layout.mjs';
import {merchantiqZh, localizeMerchantIQShell} from '../locales/merchantiq-zh-TW.mjs';
const en = {
  description: 'An analytics platform I am building to connect merchant performance, customer behaviour and operational outcomes.',
  eyebrow: 'INDEPENDENT PROJECT / DATA PRODUCT', subtitle: 'Merchant Intelligence & Analytics', status: 'In active development',
  intro: [
    'MerchantIQ is an analytics platform I am building to explore how ecommerce marketplaces perform at both merchant and operational levels. It brings transaction data, customer behaviour, fulfilment outcomes and merchant performance into a single interactive workspace.',
    'I started the project to explore the intersection of analytics engineering, business intelligence and data product development. I wanted to build the entire analytical workflow, from source data and warehouse modelling to an interface that supports practical business questions.',
    'The platform currently uses historical transaction data from Olist, a Brazilian ecommerce marketplace dataset.'
  ],
  github: 'View GitHub', allWork: 'All Work', motivationLabel: 'MOTIVATION', motivationTitle: 'From transaction records to questions worth exploring.',
  motivation: 'Marketplace performance spans connected questions: which merchants drive GMV, whether customers return, where deliveries fall behind and whether the data is reliable. I wanted one analytical workflow where users can move from overall performance to merchant contributions and complete order baskets, with metric definitions and quality evidence close at hand.',
  productLabel: 'PRODUCT', productTitle: 'Connected views. One analytical workspace.',
  imageNote: 'Screenshots from the Phase 2.1 local production build. Select an image to view it in full.',
  captions: ['Executive overview and daily performance', 'Merchant detail and order drill-downs', 'Customer retention heatmap', 'Data quality and reconciliation', 'Traditional Chinese dark appearance', 'Mobile order detail'],
  imageAlts: ['MerchantIQ English executive overview with real GMV and period insights.', 'Merchant detail with merchandise contributions, monitoring evidence and orders.', 'Monthly retention heatmap calculated from observed customer counts.', 'Publication checks, source warnings and ingestion history.', 'MerchantIQ overview in Traditional Chinese and dark appearance.', 'Mobile full-basket order detail separating merchandise, freight and payments.'],
  capabilityLabel: 'CURRENT CAPABILITIES', capabilityTitle: 'From the headline to the underlying detail.',
  capabilities: [
    ['Executive and merchant performance', 'GMV, eligible orders, average order value, merchant rankings, growth and complete order drill-downs.'],
    ['Customers and fulfilment', 'Customer cohorts, retention and repeat purchases, alongside delivery delays, cancellations and review distributions.'],
    ['Rules and data quality', 'Explainable merchant indicators with thresholds and samples, publication checks, reconciliation and ingestion history.']
  ],
  capabilityNote: 'Daily, weekly and monthly aggregation; English and Traditional Chinese; light/dark appearances; responsive desktop and mobile workflows.',
  architectureLabel: 'ARCHITECTURE', architectureTitle: 'The full route from source to analysis.',
  stages: ['Olist source CSVs', 'Python / Polars ingestion', 'PostgreSQL / SQL warehouse', 'FastAPI read-only API', 'React / TypeScript interface'],
  architectureNote: 'Docker Compose connects the database, ingestion, API and frontend. The backend defines analytical grains and business measures; the interface presents results for the same selected scope.',
  engineeringLabel: 'ANALYTICS ENGINEERING', engineeringTitle: 'Check the data before interpreting the result.',
  engineering: [
    ['Explicit grains', 'Separate order, item and merchant-order facts. Payments and reviews are aggregated to order grain before joins, preventing one-to-many inflation.'],
    ['Reproducible publication', 'Python and Polars profile and ingest the source. SQL builds dimensions and facts. The warehouse is replaced transactionally only after publication checks pass.'],
    ['Traceable quality', 'Row counts, hashes, missing values, uniqueness, references, monetary reconciliation and failed attempts remain visible. Failed rebuilds retain the last successful publication.']
  ],
  sourceCounts: '9 source CSVs · 99,441 source orders · 112,650 order items',
  eligibleCounts: '98,199 eligible orders · 3,053 active merchants · BRL 13,494,400.74 merchandise GMV',
  sourceNote: 'Purchases span September 2016–October 2018, with sparse late-period coverage. Eligible orders exclude cancelled and unavailable orders; merchandise GMV excludes freight.',
  progressLabel: 'DEVELOPMENT', progressTitle: 'Phase 2.1 completed. Still building.', completed: 'Completed', next: 'Next milestone',
  milestones: ['Phase 1 — Data Engineering & Analytical Foundations', 'Phase 2 — Product Design & Interactive Workspace', 'Phase 2.1 — MerchantIQ Branding, Internationalisation & Interactive Analytics'],
  nextMilestone: 'Phase 3 — Business Intelligence & Decision Support',
  plannedTitle: 'What I am exploring next', planned: 'Merchant segmentation, GMV movement decomposition, geographic and category-level analytics, richer drill-down workflows, AI-assisted analytical exploration and public application deployment. These are planned directions, not current features.',
  source: 'Olist ecommerce dataset', credit: 'Data-bearing views are derived from the Olist dataset and attributed under CC BY-NC-SA 4.0.'
};
export function merchantiqPage(project, pagination, locale='en') {
  const t=locale==='zh-TW'?merchantiqZh:en;
  const files=['overview','merchant-detail','retention','data-quality','dark','mobile'];
  const gallery=files.map((file,i)=>`<figure><a href="/assets/merchantiq/${file}.webp"><img src="/assets/merchantiq/${file}.webp" alt="${e(t.imageAlts[i])}" loading="lazy" width="${file==='mobile'?390:1440}" height="${file==='mobile'?844:1000}"></a><figcaption>${e(t.captions[i])}</figcaption></figure>`).join('');
  const body=`
  <section id="overview" class="case-hero container">
    <p class="eyebrow">${e(t.eyebrow)}</p><h1 class="reveal ready">MerchantIQ</h1>
    <p class="case-subtitle">${e(t.subtitle)}</p><p class="project-context">${e(t.status)}</p>
    ${t.intro.map(copy=>`<p class="lead">${e(copy)}</p>`).join('')}
    <p class="tech-line">${project.previewTechnologies.map(e).join(' · ')}</p>
    <div class="actions project-actions"><a class="primary-link" href="${e(project.url)}">${e(t.github)} ↗</a><a href="${locale==='zh-TW'?'/zh/':'/'}#work">← ${e(t.allWork)}</a></div>
  </section>
  <section id="motivation" class="section near-black"><div class="container"><p class="eyebrow">${e(t.motivationLabel)}</p><h2>${e(t.motivationTitle)}</h2><p class="lead">${e(t.motivation)}</p></div></section>
  <section id="product" class="section container"><p class="eyebrow">${e(t.productLabel)}</p><h2>${e(t.productTitle)}</h2><p class="merchantiq-note">${e(t.imageNote)}</p><div class="merchantiq-gallery">${gallery}</div><p class="merchantiq-note"><a href="https://www.kaggle.com/datasets/olistbr/brazilian-ecommerce">${e(t.source)}</a> · <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a><br>${e(t.credit)}</p></section>
  <section id="capabilities" class="section near-black"><div class="container"><p class="eyebrow">${e(t.capabilityLabel)}</p><h2>${e(t.capabilityTitle)}</h2>${detailList(t.capabilities)}<p class="merchantiq-note">${e(t.capabilityNote)}</p></div></section>
  <section id="architecture" class="section container"><p class="eyebrow">${e(t.architectureLabel)}</p><h2>${e(t.architectureTitle)}</h2><ol class="process-line merchantiq-flow">${t.stages.map(stage=>`<li>${e(stage)}</li>`).join('')}</ol><p class="lead">${e(t.architectureNote)}</p></section>
  <section id="engineering" class="section near-black"><div class="container"><p class="eyebrow">${e(t.engineeringLabel)}</p><h2>${e(t.engineeringTitle)}</h2>${detailList(t.engineering)}<p class="tech-line">${e(t.sourceCounts)}</p><p class="tech-line">${e(t.eligibleCounts)}</p><p class="merchantiq-note">${e(t.sourceNote)}</p></div></section>
  <section id="development" class="section container"><p class="eyebrow">${e(t.progressLabel)}</p><h2>${e(t.progressTitle)}</h2><p class="project-context">${e(t.status)}</p><ol class="merchantiq-progress">${t.milestones.map(text=>`<li><span>${e(t.completed)}</span><p>${e(text)}</p></li>`).join('')}<li><span>${e(t.next)}</span><p>${e(t.nextMilestone)}</p></li></ol><h3>${e(t.plannedTitle)}</h3><p class="lead">${e(t.planned)}</p><div class="actions project-actions"><a class="primary-link" href="${e(project.url)}">${e(t.github)} ↗</a></div></section>`;
  const html=casePage({title:'MerchantIQ',description:t.description,nav:[['overview',locale==='zh-TW'?'概覽':'Overview'],['product',locale==='zh-TW'?'產品介面':'Product'],['architecture',locale==='zh-TW'?'技術架構':'Architecture'],['development',locale==='zh-TW'?'開發進度':'Development']],body,pagination,pageClass:'merchantiq-page'});
  return locale==='zh-TW'?localizeMerchantIQShell(html):html;
}
