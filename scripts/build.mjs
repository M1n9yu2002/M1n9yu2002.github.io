import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
import { merchantiqPage } from '../src/components/merchantiq.mjs';
import { content as c } from '../src/content.mjs';
import { escapeHTML as esc, renderCaseStudy } from '../src/components/projects.mjs';
import { projectPreviews } from '../src/components/previews.mjs';
import { projectNavigation } from '../src/components/case-layout.mjs';
import { customerRiskPage, modellingPage, dissertationPage } from '../src/components/analysis-cases.mjs';
import { bristolPage } from '../src/components/bristol.mjs';
import { renderAcademicHighlights } from '../src/components/academic-highlights.mjs';
import { awardTitle, awardDate, awardDateLabel } from '../src/data/bristol-award.mjs';
import { nkustPage } from '../src/components/nkust.mjs';
import { addLanguageSwitch } from '../src/components/language-switch.mjs';
import { localizeHomeTemplate, localizeHomeContent } from '../src/locales/zh-TW.mjs';
import { localizeBristolPage } from '../src/locales/bristol-zh-TW.mjs';
import { localizeNkustPage } from '../src/locales/nkust-zh-TW.mjs';
import { localizeLiquidityShockPage } from '../src/locales/liquidity-shock-zh-TW.mjs';
import { localizeMindpassPage } from '../src/locales/mindpass-zh-TW.mjs';
import { localizeCustomerRiskPage } from '../src/locales/customer-risk-zh-TW.mjs';
import { localizeModellingPage } from '../src/locales/modelling-pipeline-zh-TW.mjs';
const scale=c.research.scale;
const riskFigures=JSON.parse(await readFile(new URL('../src/data/customer-risk-figures.json',import.meta.url),'utf8'));
if(scale.securities*scale.sessionsPerSecurity*scale.cutoffsPerSession!==scale.marketStates ||
   scale.warmupSessions+scale.targetSessions!==scale.sessionsPerSecurity ||
   scale.warmupRows+scale.targetRows!==scale.marketStates ||
   scale.spreadRecords+scale.depthRecords!==scale.shockRecords ||
   scale.droppedEvents!==0 || scale.duplicatedEvents!==0){
  throw Error('Dissertation data-scale values are internally inconsistent');
}
const link = (key,label,cls='') => {
 const url=c.links[key];
 if (!url || url.startsWith('TODO_')) return `<span class="unavailable ${cls}" aria-disabled="true" title="${esc(url || 'Link not supplied')}">${label}<span class="sr-only"> — link not yet available</span></span>`;
 const href=key==='email'?`mailto:${url}`:url;
 if (!/^(https:\/\/|mailto:|\.\/|\/)/.test(href)) throw Error(`Unsupported link: ${key}`);
 return `<a class="${cls}" href="${esc(href)}">${label}</a>`;
};
// Abstract depth layers, deliberately illustrative: no fabricated market observations.
let layers='';
for(let row=0;row<22;row++){
 let d='';
 for(let i=0;i<=120;i++){
 const x=80+i*8.7+row*3.3;
 const envelope=Math.exp(-Math.pow((i-63)/29,2));
 const y=282+row*6.1-envelope*(55+22*Math.sin(i*.19+row*.13)+29*Math.cos(i*.085-row*.11))-Math.exp(-Math.pow((i-75)/7,2))*68;
 d+=`${i?'L':'M'}${x.toFixed(1)},${y.toFixed(1)} `;
 }
 layers+=`<path d="${d}" fill="none" stroke="${row===9?'#a8f5ef':'#b8bec6'}" stroke-opacity="${row===9?'.85':(.13+row*.017).toFixed(2)}" stroke-width="${row===9?'1.5':'.8'}"/>`;
}
const visual=`<svg viewBox="0 0 1280 480" aria-hidden="true" focusable="false">${layers}</svg>`;
let html=await readFile(new URL('../src/index.html',import.meta.url),'utf8');
const renderEducation = (entries, locale) => entries.map(([school, degree, years, ranking], index) => {
 const bristol = index === 0;
 const zh = locale === 'zh-TW';
 const href = `${zh ? '/zh/' : './'}${bristol ? 'bristol' : 'nkust'}.html`;
 return `<div class="education-row"><span class="index">0${index + 1}</span><h3><a class="education-link" href="${href}">${esc(school)} <span aria-hidden="true">↗</span></a></h3>
<div class="education-details"><p>${esc(degree)}</p>
<p class="education-years">${esc(years)}</p>${bristol ? `
<p class="education-status" lang="en">${esc(awardTitle)}</p>${zh ? '<p class="education-status">碩士學位獲 Merit 等級 · 碩士論文達 Distinction 水準</p>' : ''}
<p class="education-award-date">${zh ? '授予日期' : 'Awarded'} <time datetime="${awardDate}">${awardDateLabel[locale]}</time></p>
${renderAcademicHighlights(locale)}` : ''}${ranking ? `
<p class="education-ranking">${esc(ranking)}</p>` : ''}</div></div>`;
}).join('');
const values={
 NAV_RESUME:link('resume','Résumé <span aria-hidden="true">↗</span>','nav-resume'), HERO_RESUME:link('resume','Résumé <span aria-hidden="true">↗</span>'), HERO_VISUAL:visual,
 SKILLS:c.skills.map(([title,items])=>`<div><h3>${esc(title)}</h3><ul>${items.map(s=>`<li>${typeof s==='string'?esc(s):`<p class="skill-label">${esc(s.label)}</p>\n<p class="skill-detail">${esc(s.detail)}</p>`}</li>`).join('')}</ul></div>`).join(''),
 EDUCATION:renderEducation(c.education, 'en'),
 CONTACT:[['email','Email'],['linkedin','LinkedIn'],['github','GitHub'],['resume','Résumé']].map(([k,l])=>link(k,`${l} <span aria-hidden="true">↗</span>`)).join(''),
 PROJECT_PREVIEWS:projectPreviews(c),
 PROJECT_COUNT:String(c.projects.length+1).padStart(2,'0'),
 marketStatesShort:esc((scale.marketStates/1e6).toFixed(2)+'M'),
 shockRecordsShort:esc((scale.shockRecords/1e3).toFixed(1)+'K'),
 recoveryRowsShort:esc((scale.recoveryRows/1e6).toFixed(2)+'M'),
 ...Object.fromEntries(Object.entries(scale).map(([k,v])=>[k,esc(Number(v).toLocaleString('en-US'))])),
 researchTech:c.research.technologies.map(esc).join(' · '),
 scaleSecurities:esc(scale.securities),
 ...Object.fromEntries(Object.entries(c.research).map(([k,v])=>[k,esc(v)]))
};
const interpolate = (text, replacements=values) => text.replace(/\{\{(\w+)\}\}/g,(_,k)=>{if(!(k in replacements)) throw Error(`Unknown token ${k}`);return replacements[k]});
const siteUrl='https://m1n9yu2002.github.io';
const merchantiqSeo=(markup,locale)=>markup.replace('</head>',`<link rel="canonical" href="${siteUrl}${locale==='zh-TW'?'/zh/merchantiq.html':'/merchantiq.html'}"><link rel="alternate" hreflang="en" href="${siteUrl}/merchantiq.html"><link rel="alternate" hreflang="zh-TW" href="${siteUrl}/zh/merchantiq.html"></head>`);
const homeSeo = markup => markup.replace('</head>', `<link rel="canonical" href="${siteUrl}${markup.includes('<html lang="zh-Hant">')?'/zh/':'/'}"><link rel="alternate" hreflang="en" href="${siteUrl}/"><link rel="alternate" hreflang="zh-TW" href="${siteUrl}/zh/"></head>`);
const bristolSeo = (markup, locale) => markup.replace('</head>', `<link rel="canonical" href="${siteUrl}${locale==='zh-TW'?'/zh/bristol.html':'/bristol.html'}"><link rel="alternate" hreflang="en" href="${siteUrl}/bristol.html"><link rel="alternate" hreflang="zh-TW" href="${siteUrl}/zh/bristol.html"></head>`);
const nkustSeo = (markup, locale) => markup.replace('</head>', `<link rel="canonical" href="${siteUrl}${locale==='zh-TW'?'/zh/nkust.html':'/nkust.html'}"><link rel="alternate" hreflang="en" href="${siteUrl}/nkust.html"><link rel="alternate" hreflang="zh-TW" href="${siteUrl}/zh/nkust.html"></head>`);
const liquidityShockSeo = (markup, locale) => markup.replace('</head>', `<link rel="canonical" href="${siteUrl}${locale==='zh-TW'?'/zh/liquidity-shock.html':'/liquidity-shock.html'}"><link rel="alternate" hreflang="en" href="${siteUrl}/liquidity-shock.html"><link rel="alternate" hreflang="zh-TW" href="${siteUrl}/zh/liquidity-shock.html"></head>`);
const mindpassSeo = (markup, locale) => markup.replace('</head>', `<link rel="canonical" href="${siteUrl}${locale==='zh-TW'?'/zh/mindpass.html':'/mindpass.html'}"><link rel="alternate" hreflang="en" href="${siteUrl}/mindpass.html"><link rel="alternate" hreflang="zh-TW" href="${siteUrl}/zh/mindpass.html"></head>`);
const customerRiskSeo = (markup, locale) => markup.replace('</head>', `<link rel="canonical" href="${siteUrl}${locale==='zh-TW'?'/zh/customer-risk.html':'/customer-risk.html'}"><link rel="alternate" hreflang="en" href="${siteUrl}/customer-risk.html"><link rel="alternate" hreflang="zh-TW" href="${siteUrl}/zh/customer-risk.html"></head>`);
const modellingSeo = (markup, locale) => markup.replace('</head>', `<link rel="canonical" href="${siteUrl}${locale==='zh-TW'?'/zh/modelling-pipeline.html':'/modelling-pipeline.html'}"><link rel="alternate" hreflang="en" href="${siteUrl}/modelling-pipeline.html"><link rel="alternate" hreflang="zh-TW" href="${siteUrl}/zh/modelling-pipeline.html"></head>`);
const zhContent=localizeHomeContent(c);
const zhValues={
 ...values,
 NAV_RESUME:link('resume','履歷 <span aria-hidden="true">↗</span>','nav-resume'),
 HERO_RESUME:link('resume','履歷 <span aria-hidden="true">↗</span>'),
 PROJECT_PREVIEWS:projectPreviews(zhContent,'zh-TW'),
 SKILLS:zhContent.skills.map(([title,items])=>`<div><h3>${esc(title)}</h3><ul>${items.map(s=>`<li>${typeof s==='string'?esc(s):`<p class="skill-label">${esc(s.label)}</p>\n<p class="skill-detail">${esc(s.detail)}</p>`}</li>`).join('')}</ul></div>`).join(''),
 EDUCATION:renderEducation(zhContent.education, 'zh-TW'),
 CONTACT:[['email','Email'],['linkedin','LinkedIn'],['github','GitHub'],['resume','履歷']].map(([k,l])=>link(k,`${l} <span aria-hidden="true">↗</span>`)).join('')
};
const zhHtml=homeSeo(interpolate(localizeHomeTemplate(html),zhValues));
html=homeSeo(interpolate(html));
// Matching destinations are enabled only after the corresponding page exists.
const localizedPages = {'merchantiq.html':{zh:'/zh/merchantiq.html'},'index.html': {zh:'/zh/'}, 'bristol.html': {zh:'/zh/bristol.html'}, 'nkust.html': {zh:'/zh/nkust.html'}, 'liquidity-shock.html': {zh:'zh/liquidity-shock.html'}, 'mindpass.html': {zh:'zh/mindpass.html'}, 'customer-risk.html': {zh:'zh/customer-risk.html'}, 'modelling-pipeline.html': {zh:'zh/modelling-pipeline.html'}};
const withLanguageSwitch = (filename, markup) => addLanguageSwitch(markup, {
 currentLocale: 'en', alternateHref: localizedPages[filename]?.zh ?? null
});
await mkdir(new URL('../dist/assets/',import.meta.url),{recursive:true});
await writeFile(new URL('../dist/index.html',import.meta.url),withLanguageSwitch('index.html',html));
await mkdir(new URL('../dist/zh/',import.meta.url),{recursive:true});
await writeFile(new URL('../dist/zh/index.html',import.meta.url),addLanguageSwitch(zhHtml,{currentLocale:'zh-TW',alternateHref:'/'}));
for(const file of ['styles.css','app.js','favicon.svg']) await copyFile(new URL(`../src/${file}`,import.meta.url),new URL(`../dist/assets/${file}`,import.meta.url));
await copyFile(new URL('../src/resume-viewer.js',import.meta.url),new URL('../dist/assets/resume-viewer.js',import.meta.url));
await mkdir(new URL('../dist/assets/pdfjs/',import.meta.url),{recursive:true});
for(const file of ['pdf.min.mjs','pdf.worker.min.mjs']) await copyFile(new URL(`../node_modules/pdfjs-dist/build/${file}`,import.meta.url),new URL(`../dist/assets/pdfjs/${file}`,import.meta.url));
await copyFile(new URL('../node_modules/pdfjs-dist/LICENSE',import.meta.url),new URL('../dist/assets/pdfjs/LICENSE',import.meta.url));
await copyFile(new URL('../src/Mingyu_Wang_Data_Analyst_CV_2026-12-02.pdf',import.meta.url),new URL('../dist/Mingyu_Wang_Data_Analyst_CV.pdf',import.meta.url));
await copyFile(new URL('../src/pages/resume.html',import.meta.url),new URL('../dist/resume.html',import.meta.url));
await mkdir(new URL('../dist/assets/customer-risk/',import.meta.url),{recursive:true});
for(const file of ['risk-exposure-fomo.png','selected-cohort-pnl.png']) await copyFile(new URL(`../src/assets/customer-risk/${file}`,import.meta.url),new URL(`../dist/assets/customer-risk/${file}`,import.meta.url));
const allProjects=[{id:'liquidity-shock',...c.research},...c.projects.filter(p=>p.id!=='merchantiq'),c.projects.find(p=>p.id==='merchantiq')];
const pagination=id=>projectNavigation(id,allProjects);
const existingResearch=interpolate(await readFile(new URL('../src/pages/liquidity-shock.html',import.meta.url),'utf8'));
const pages={
 merchantiq:merchantiqSeo(merchantiqPage(c.projects.find(p=>p.id==='merchantiq'),pagination('merchantiq')),'en'),
 'liquidity-shock':dissertationPage(c.research,existingResearch,pagination('liquidity-shock')),
 mindpass:renderCaseStudy(c.projects.find(p=>p.id==='mindpass'),pagination('mindpass')),
 'customer-risk':customerRiskPage(c.projects.find(p=>p.id==='customer-risk'),pagination('customer-risk'),riskFigures),
 'modelling-pipeline':modellingPage(c.projects.find(p=>p.id==='modelling-pipeline'),pagination('modelling-pipeline'))
 ,bristol:bristolPage(),nkust:nkustPage()
};
for(const [slug,page] of Object.entries(pages))await writeFile(new URL(`../dist/${slug}.html`,import.meta.url),withLanguageSwitch(`${slug}.html`,slug==='bristol'?bristolSeo(page,'en'):slug==='nkust'?nkustSeo(page,'en'):slug==='liquidity-shock'?liquidityShockSeo(page,'en'):slug==='mindpass'?mindpassSeo(page,'en'):slug==='customer-risk'?customerRiskSeo(page,'en'):slug==='modelling-pipeline'?modellingSeo(page,'en'):page));
await writeFile(new URL('../dist/zh/liquidity-shock.html',import.meta.url),addLanguageSwitch(liquidityShockSeo(localizeLiquidityShockPage(pages['liquidity-shock']),'zh-TW'),{currentLocale:'zh-TW',alternateHref:'../liquidity-shock.html'}));
await writeFile(new URL('../dist/zh/mindpass.html',import.meta.url),addLanguageSwitch(mindpassSeo(localizeMindpassPage(pages.mindpass),'zh-TW'),{currentLocale:'zh-TW',alternateHref:'../mindpass.html'}));
await writeFile(new URL('../dist/zh/customer-risk.html',import.meta.url),addLanguageSwitch(customerRiskSeo(localizeCustomerRiskPage(pages['customer-risk']),'zh-TW'),{currentLocale:'zh-TW',alternateHref:'../customer-risk.html'}));
await writeFile(new URL('../dist/zh/modelling-pipeline.html',import.meta.url),addLanguageSwitch(modellingSeo(localizeModellingPage(pages['modelling-pipeline']),'zh-TW'),{currentLocale:'zh-TW',alternateHref:'../modelling-pipeline.html'}));
await writeFile(new URL('../dist/zh/bristol.html',import.meta.url),addLanguageSwitch(bristolSeo(localizeBristolPage(bristolPage('zh-TW')),'zh-TW'),{currentLocale:'zh-TW',alternateHref:'/bristol.html'}));
await writeFile(new URL('../dist/zh/nkust.html',import.meta.url),addLanguageSwitch(nkustSeo(localizeNkustPage(pages.nkust),'zh-TW'),{currentLocale:'zh-TW',alternateHref:'/nkust.html'}));
await writeFile(new URL('../dist/.nojekyll',import.meta.url),'');
console.log('Production build complete: dist/ (static, relative asset paths).');

await writeFile(new URL('../dist/zh/merchantiq.html',import.meta.url),addLanguageSwitch(merchantiqSeo(merchantiqPage(c.projects.find(p=>p.id==='merchantiq'),pagination('merchantiq'),'zh-TW'),'zh-TW'),{currentLocale:'zh-TW',alternateHref:'/merchantiq.html'}));
await mkdir(new URL('../dist/assets/merchantiq/',import.meta.url),{recursive:true});
for(const file of ['overview','merchant-detail','retention','data-quality','dark','mobile']) await copyFile(new URL(`../src/assets/merchantiq/${file}.webp`,import.meta.url),new URL(`../dist/assets/merchantiq/${file}.webp`,import.meta.url));
