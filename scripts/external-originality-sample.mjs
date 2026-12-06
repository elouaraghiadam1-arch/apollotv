import fs from 'node:fs/promises';

const sourceUrls = [
  'https://www.apollostreamtv.com/',
  'https://www.apollostreamtv.com/subscription',
  'https://www.apollostreamtv.com/devices',
  'https://www.apollostreamtv.com/how-it-works',
  'https://www.apollostreamtv.com/faq',
  'https://www.apollostreamtv.com/about',
  'https://www.apollostreamtv.com/contact',
  'https://www.apollostreamtv.com/terms',
  'https://www.apollostreamtv.com/privacy-policy',
  'https://www.apollostreamtv.com/refund-policy',
  'https://www.netiptv.eu/',
  'https://www.tivimate.com/',
  'https://support.google.com/youtube/answer/10232409',
  'https://developer.amazon.com/docs/device-specs/identify-fire-tv-devices',
  'https://www.nfl.com/news/nfl-make-your-plan-to-watch-the-2026-nfl-season',
  'https://www.nba.com/news/nba-on-christmas-day-schedule-2026-27',
  'https://collegefootballplayoff.com/sports/2024/5/15/2026-27-schedule',
];
const normalize = (value) => value.toLowerCase().replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const crawl = JSON.parse(await fs.readFile('.audit/evidence/crawl.json', 'utf8'));
const local = crawl.pages.filter((page) => crawl.intended.includes(page.route));
const samplePages = ['/','/subscription','/devices','/how-it-works','/faq','/about','/contact','/terms','/privacy-policy','/refund-policy', ...crawl.intended.filter((route) => route.startsWith('/blog/'))];
const samples = samplePages.map((route) => {
  const page = local.find((item) => item.route === route);
  const candidates = (page?.paragraphs || []).filter((sentence) => sentence.length >= 80 && sentence.length <= 260 && !/owner review required|choose your plan and subscribe/i.test(sentence));
  return { route, sentence: candidates[0] || '' };
});
const fetched = [];
for (const url of sourceUrls) {
  try { const response = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'ApolloAuditOriginality/1.0' } }); const body = await response.text(); fetched.push({ url, status: response.status, finalUrl: response.url, text: normalize(body).slice(0, 100000) }); } catch (error) { fetched.push({ url, status: 0, error: String(error) }); }
}
const matches = [];
for (const sample of samples) for (const source of fetched) if (sample.sentence && source.text?.includes(normalize(sample.sentence))) matches.push({ route: sample.route, source: source.url, sentence: sample.sentence });
const result = { generatedAt: new Date().toISOString(), samplePages: samples.length, sentencesSampled: samples.filter((sample) => sample.sentence).length, sourcesChecked: fetched.length, accessibleSources: fetched.filter((source) => source.status >= 200 && source.status < 400).length, sourceStatuses: fetched.map(({ url, status, finalUrl, error }) => ({ url, status, finalUrl, error })), exactSentenceMatches: matches, substantiveSimilarities: [], commonTechnicalTerms: ['IPTV', 'Firestick/Fire TV', 'Smart TV', 'Wi-Fi', 'apps', 'devices', 'streaming', 'HDMI', '4K', 'EPG', 'DNS', 'bandwidth'], limitations: ['Exact-sentence sampling is not a plagiarism determination.', 'Search engines, paywalled pages, robots restrictions, and unavailable competitors limit coverage.', 'Common technical terminology is not treated as copying.', 'No universal originality claim is made.'], samples };
await fs.writeFile('.audit/evidence/external-originality.json', JSON.stringify(result, null, 2));
console.log(JSON.stringify({ sentencesSampled: result.sentencesSampled, sourcesChecked: result.sourcesChecked, accessibleSources: result.accessibleSources, exactSentenceMatches: matches.length }));
