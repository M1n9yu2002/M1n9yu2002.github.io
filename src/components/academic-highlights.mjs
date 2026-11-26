import { academicHighlights } from '../data/bristol-award.mjs';
import { escapeHTML } from './utils.mjs';

export function renderAcademicHighlights(locale) {
  const zh = locale === 'zh-TW';
  const heading = zh ? '學術成果' : 'Academic Highlights';
  return `<div class="academic-highlights">
    <p class="academic-highlights-heading">${heading}</p>
    <dl>${academicHighlights.map(({ title, zh: translated }) => `<div><dt>${escapeHTML(zh ? translated : title)}</dt><dd lang="en">Distinction level</dd></div>`).join('')}</dl>
  </div>`;
}
