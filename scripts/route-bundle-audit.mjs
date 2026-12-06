import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const label = process.argv[2] || 'baseline';
const base = 'http://127.0.0.1:3000';
const routes = ['/', '/subscription', '/devices', '/faq', '/blog', '/blog/iptv-usa-trends-2027', '/terms'];
const modes = ['mobile', 'desktop'];
const outputDir = `.audit/evidence/lighthouse-${label}`;
await fs.mkdir(outputDir, { recursive: true });
const jobs = [];
for (const route of routes) for (const mode of modes) for (let repeat = 1; repeat <= 3; repeat += 1) jobs.push({ route, mode, repeat });
const rows = [];
const normalize = (job, report) => {
  const audits = report.audits || {};
  const scripts = audits['total-byte-weight']?.details?.items || [];
  const scriptTree = audits['script-treemap-data']?.details?.nodes || [];
  return {
    ...job,
    status: 'ok',
    performance: report.categories?.performance?.score == null ? null : report.categories.performance.score * 100,
    accessibility: report.categories?.accessibility?.score == null ? null : report.categories.accessibility.score * 100,
    bestPractices: report.categories?.['best-practices']?.score == null ? null : report.categories['best-practices'].score * 100,
    seo: report.categories?.seo?.score == null ? null : report.categories.seo.score * 100,
    lcp: audits['largest-contentful-paint']?.numericValue ?? null,
    tbt: audits['total-blocking-time']?.numericValue ?? null,
    fcp: audits['first-contentful-paint']?.numericValue ?? null,
    cls: audits['cumulative-layout-shift']?.numericValue ?? null,
    jsTransfer: scripts.filter((item) => /\.js(?:\?|$)/.test(item.url || '')).reduce((sum, item) => sum + (item.totalBytes || 0), 0),
    jsResourceBytes: scripts.filter((item) => /\.js(?:\?|$)/.test(item.url || '')).reduce((sum, item) => sum + (item.totalBytes || 0), 0),
    jsParsedBytes: scriptTree.reduce((sum, item) => sum + (item.resourceBytes || 0), 0),
    scriptEvaluationMs: audits['bootup-time']?.numericValue ?? null,
    mainThreadMs: audits['mainthread-work-breakdown']?.numericValue ?? null,
  };
};
for (const job of jobs) {
  const slug = job.route === '/' ? 'home' : job.route.slice(1).replaceAll('/', '__');
  const output = path.join(outputDir, `${slug}-${job.mode}-${job.repeat}.json`);
  try {
    const cached = JSON.parse(await fs.readFile(output, 'utf8'));
    if (cached.lighthouseVersion) {
      rows.push(normalize(job, cached));
      continue;
    }
  } catch {}
  const args = [`${base}${job.route}`, '--quiet', '--output=json', `--output-path=${output}`, '--chrome-path=/usr/bin/chromium', '--only-categories=performance,accessibility,best-practices,seo', '--throttling-method=simulate', '--disable-full-page-screenshot'];
  if (job.mode === 'desktop') args.push('--preset=desktop');
  const result = spawnSync(process.execPath, ['/tmp/opencode/lighthouse/node_modules/.bin/lighthouse', ...args], { encoding: 'utf8', timeout: 120000 });
  if (result.status !== 0) { rows.push({ ...job, status: 'failed', error: result.stderr?.slice(-1000) }); continue; }
  const report = JSON.parse(await fs.readFile(output, 'utf8'));
  rows.push(normalize(job, report));
}
const median = (values) => { const sorted = values.filter((value) => Number.isFinite(value)).sort((a, b) => a - b); return sorted.length ? sorted[Math.floor(sorted.length / 2)] : null; };
const summaries = Object.fromEntries(routes.flatMap((route) => modes.map((mode) => {
  const selected = rows.filter((row) => row.route === route && row.mode === mode && row.status === 'ok' && row.performance != null);
  return [`${route}|${mode}`, Object.fromEntries(['performance', 'accessibility', 'bestPractices', 'seo', 'lcp', 'tbt', 'fcp', 'cls', 'jsTransfer', 'jsResourceBytes', 'jsParsedBytes', 'scriptEvaluationMs', 'mainThreadMs'].map((metric) => [metric, median(selected.map((row) => row[metric]))]))];
})));
const manifest = JSON.parse(await fs.readFile('.next/build-manifest.json', 'utf8'));
const chunkSizes = {};
for (const [route, files] of Object.entries(manifest.pages)) chunkSizes[route] = await Promise.all(files.map(async (file) => ({ file, bytes: (await fs.stat(path.join('.next', file))).size })));
const result = { generatedAt: new Date().toISOString(), label, routes, modes, repeats: 3, rows, summaries, chunkSizes };
await fs.writeFile(`.audit/evidence/route-bundle-${label}.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify({ label, jobs: jobs.length, ok: rows.filter((row) => row.status === 'ok').length, failed: rows.filter((row) => row.status !== 'ok').length, summaries }, null, 2));
