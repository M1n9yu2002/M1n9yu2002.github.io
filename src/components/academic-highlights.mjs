import { academicHighlights } from '../data/bristol-award.mjs';
import { escapeHTML } from './utils.mjs';

export function renderAcademicHighlights(locale) {
  const zh = locale === 'zh-TW';
  const heading = zh ? '學術成果' : 'Academic Highlights';
  const summary = zh
    ? '三項學術成果達 Distinction 等級水準，占碩士學程總學分的 55.6%。'
    : 'Three academic achievements at Distinction level, representing 100 of 180 credits (55.6%).';
  return `<div class="academic-highlights">
    <p class="academic-highlights-heading">${heading}</p>
    <dl>${academicHighlights.map(({ title, zh: translated, mark }) => `<div><dt>${escapeHTML(zh ? translated : title)}</dt><dd>${mark}/100</dd></div>`).join('')}</dl>
    <p class="academic-highlights-summary">${summary}</p>
  </div>`;
}
