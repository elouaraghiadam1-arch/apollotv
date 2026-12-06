import fs from 'node:fs';
import path from 'node:path';

const dir = '.audit/evidence/lighthouse';
const files = fs.readdirSync(dir).filter((name) => name.endsWith('.json'));
const resourceBytes = (report, type) => (report.audits['network-requests']?.details?.items || []).filter((item) => item.resourceType === type).reduce((total, item) => total + (item.transferSize || 0), 0);
const rows = files.map((file) => {
  const report = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
  const audits = report.audits; const categories = report.categories;
  return { file, route: report.requestedUrl.replace('http://127.0.0.1:3000', '') || '/', performance: categories.performance?.score, accessibility: categories.accessibility?.score, bestPractices: categories['best-practices']?.score, seo: categories.seo?.score, lcp: audits['largest-contentful-paint']?.numericValue ?? null, cls: audits['cumulative-layout-shift']?.numericValue ?? null, tbt: audits['total-blocking-time']?.numericValue ?? null, fcp: audits['first-contentful-paint']?.numericValue ?? null, speedIndex: audits['speed-index']?.numericValue ?? null, requests: audits['network-requests']?.details?.items?.length ?? null, jsBytes: resourceBytes(report, 'Script'), cssBytes: resourceBytes(report, 'Stylesheet'), imageBytes: resourceBytes(report, 'Image'), lighthouseVersion: report.lighthouseVersion, browser: report.environment?.hostUserAgent, seoFailures: Object.values(audits).filter((audit) => audit.score === 0).map((audit) => audit.id), throttling: report.configSettings?.throttlingMethod || 'unknown' };
});
const median = (values) => { const sorted = values.filter((value) => value != null).sort((a, b) => a - b); return sorted.length ? sorted[Math.floor(sorted.length / 2)] : null; };
const aggregate = (items) => Object.fromEntries(['performance', 'accessibility', 'bestPractices', 'seo', 'lcp', 'cls', 'tbt', 'fcp', 'speedIndex', 'requests', 'jsBytes', 'cssBytes', 'imageBytes'].map((field) => [field, median(items.map((item) => item[field]))]));
const representative = {};
for (const route of ['/', '/subscription', '/blog/iptv-usa-trends-2027']) for (const mode of ['mobile', 'desktop']) representative[`${route}:${mode}`] = aggregate(rows.filter((row) => row.route === route && row.file.includes(`-${mode}-`)));
const summary = { generatedAt: new Date().toISOString(), lighthouseVersion: rows[0]?.lighthouseVersion, browser: rows[0]?.browser, throttling: rows[0]?.throttling, totalRuns: rows.length, allRouteRuns: rows.filter((row) => !rows.filter((candidate) => candidate.route === row.route && candidate.file.includes(`-${row.file.includes('-mobile-') ? 'mobile' : 'desktop'}-`)).length > 1).length, mobile: aggregate(rows.filter((row) => row.file.includes('-mobile-'))), desktop: aggregate(rows.filter((row) => row.file.includes('-desktop-'))), representative, rows, seoFailureCounts: Object.fromEntries([...new Set(rows.flatMap((row) => row.seoFailures))].map((id) => [id, rows.filter((row) => row.seoFailures.includes(id)).length])) };
fs.writeFileSync('.audit/evidence/lighthouse-results.json', JSON.stringify(summary, null, 2));
console.log(JSON.stringify({ totalRuns: summary.totalRuns, mobile: summary.mobile, desktop: summary.desktop, seoFailureCounts: summary.seoFailureCounts }, null, 2));
