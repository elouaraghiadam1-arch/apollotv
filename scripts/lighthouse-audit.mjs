import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const base = 'http://127.0.0.1:3000';
const routes = ['/', '/about', '/refund-policy', '/devices', '/contact', '/how-it-works', '/terms', '/privacy-policy', '/subscription', '/faq', '/blog', '/blog/iptv-usa-trends-2027', '/blog/best-iptv-players-firestick', '/blog/nfl-christmas-day-2026', '/blog/nba-christmas-day-2026', '/blog/college-football-playoff-2026-27', '/blog/how-to-set-up-iptv-firestick-usa', '/blog/tivimate-vs-iptv-smarters-pro', '/blog/how-to-fix-iptv-buffering', '/blog/iptv-smart-tv-usa', '/blog/4k-iptv-streaming-usa'];
const representative = ['/', '/subscription', '/blog/iptv-usa-trends-2027'];
const modes = ['mobile', 'desktop'];
const outputDir = '.audit/evidence/lighthouse';
await fs.mkdir(outputDir, { recursive: true });
const runs = [];
const jobs = [];
for (const route of routes) for (const mode of modes) jobs.push({ route, mode, repeat: 1 });
for (const route of representative) for (const mode of modes) for (let repeat = 1; repeat <= 3; repeat += 1) jobs.push({ route, mode, repeat });
for (const job of jobs) {
  const slug = job.route === '/' ? 'home' : job.route.slice(1).replaceAll('/', '__');
  const output = path.join(outputDir, `${slug}-${job.mode}-${job.repeat}.json`);
  const args = ['--yes', '--package=lighthouse@12.8.2', 'lighthouse', `${base}${job.route}`, '--quiet', '--output=json', `--output-path=${output}`, '--chrome-path=/usr/bin/chromium', '--only-categories=performance,accessibility,best-practices,seo', '--throttling-method=simulate', '--disable-full-page-screenshot'];
  if (job.mode === 'desktop') args.push('--preset=desktop');
  const lighthouseArgs = args.slice(3);
  const result = spawnSync('/tmp/opencode/lighthouse/node_modules/.bin/lighthouse', lighthouseArgs, { encoding: 'utf8', timeout: 120000 });
  if (result.status !== 0) { runs.push({ ...job, status: 'failed', exitCode: result.status, stderr: result.stderr?.slice(-1000) }); continue; }
  try { const report = JSON.parse(await fs.readFile(output, 'utf8')); runs.push({ ...job, status: 'ok', reportPath: output, report }); } catch (error) { runs.push({ ...job, status: 'failed', error: String(error) }); }
}
const compact = (value) => value == null ? null : Math.round(value * 1000) / 1000;
const resourceBytes = (audits, type) => (audits['total-byte-weight']?.details?.items || []).filter((item) => item.resourceType === type).reduce((total, item) => total + (item.transferSize || 0), 0);
const rows = runs.map((run) => {
  const audits = run.report?.audits || {};
  const categories = run.report?.categories || {};
  return { route: run.route, mode: run.mode, repeat: run.repeat, status: run.status, performance: compact(categories.performance?.score), accessibility: compact(categories.accessibility?.score), bestPractices: compact(categories['best-practices']?.score), seo: compact(categories.seo?.score), lcp: audits['largest-contentful-paint']?.numericValue ?? null, cls: audits['cumulative-layout-shift']?.numericValue ?? null, tbt: audits['total-blocking-time']?.numericValue ?? null, fcp: audits['first-contentful-paint']?.numericValue ?? null, speedIndex: audits['speed-index']?.numericValue ?? null, requests: audits['network-requests']?.details?.items?.length ?? null, jsBytes: resourceBytes(audits, 'Script'), cssBytes: resourceBytes(audits, 'Stylesheet'), imageBytes: resourceBytes(audits, 'Image'), browser: run.report?.environment?.hostUserAgent ?? null, lighthouseVersion: run.report?.lighthouseVersion ?? null };
});
await fs.writeFile('.audit/evidence/lighthouse-results.json', JSON.stringify({ generatedAt: new Date().toISOString(), base, browserPath: '/usr/bin/chromium', throttling: 'Lighthouse simulated throttling', routes: routes.length, modes, representativeRepeats: 3, rows }, null, 2));
console.log(JSON.stringify({ jobs: jobs.length, ok: rows.filter((row) => row.status === 'ok').length, failed: rows.filter((row) => row.status !== 'ok').length }));
