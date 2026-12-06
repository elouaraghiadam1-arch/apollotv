import { writeFile } from 'node:fs/promises';

const base = 'http://127.0.0.1:3000';
const slugs = [
  'iptv-usa-trends-2027', 'best-iptv-players-firestick', 'nfl-christmas-day-2026',
  'nba-christmas-day-2026', 'college-football-playoff-2026-27', 'how-to-set-up-iptv-firestick-usa',
  'tivimate-vs-iptv-smarters-pro', 'how-to-fix-iptv-buffering',
  'iptv-smart-tv-usa', '4k-iptv-streaming-usa',
];
const clean = (html) => html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/\s+/g, ' ').trim();
const words = (text) => text.toLowerCase().split(/\s+/).filter(Boolean);
const shingles = (text) => new Set(words(text).map((_, i, a) => a.slice(i, i + 5).join(' ')).filter((x) => x.split(' ').length === 5));
const similarity = (a, b) => { const aa = shingles(a); const bb = shingles(b); const intersection = [...aa].filter((x) => bb.has(x)).length; return intersection / Math.max(1, new Set([...aa, ...bb]).size); };

const all = new Map();
const perArticle = [];
for (const slug of slugs) {
  const html = await (await fetch(`${base}/blog/${slug}`)).text();
  const article = (html.match(/<article[\s\S]*?<\/article>/i) || [''])[0];
  const body = (article.match(/<div class="blog-body">([\s\S]*?)<section id="faqs"/i) || ['', ''])[1];
  const paragraphs = [...body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map((match) => clean(match[1])).filter((text) => words(text).length >= 20 && !text.startsWith('Quick answer:'));
  for (const text of paragraphs) all.set(text, [...(all.get(text) || []), slug]);
  perArticle.push({ slug, paragraphs: paragraphs.length });
}
const duplicateGroups = [...all].filter(([, articles]) => articles.length > 1);
const texts = [...all.keys()];
const near = [];
for (let i = 0; i < texts.length; i += 1) for (let j = i + 1; j < texts.length; j += 1) {
  const score = similarity(texts[i], texts[j]);
  if (score >= 0.8 && texts[i] !== texts[j]) near.push({ score: Number(score.toFixed(3)), first: texts[i].slice(0, 180), second: texts[j].slice(0, 180) });
}
const result = {
  generatedAt: new Date().toISOString(),
  paragraphs: perArticle.reduce((total, article) => total + article.paragraphs, 0),
  exactDuplicateTexts: duplicateGroups.length,
  exactDuplicateOccurrences: duplicateGroups.reduce((total, [, articles]) => total + articles.length, 0),
  exactDuplicateExtraOccurrences: duplicateGroups.reduce((total, [, articles]) => total + articles.length - 1, 0),
  nearDuplicatePairs: near.length,
  near,
  perArticle: perArticle.map((article) => ({ ...article, exactDuplicateParagraphs: duplicateGroups.filter(([, articles]) => articles.includes(article.slug)).length })),
};
await writeFile('.qa/originality.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
