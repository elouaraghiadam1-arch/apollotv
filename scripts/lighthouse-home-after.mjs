import { spawnSync } from 'node:child_process';
const base = 'http://127.0.0.1:3000/';
for (const mode of ['mobile', 'desktop']) for (let repeat = 1; repeat <= 3; repeat += 1) {
  const args = [base, '--quiet', '--output=json', `--output-path=.audit/evidence/lighthouse/home-${mode}-after-seq-${repeat}.json`, '--chrome-path=/usr/bin/chromium', "--chrome-flags=--headless=new --no-sandbox --disable-gpu --disable-dev-shm-usage", '--only-categories=performance,accessibility,best-practices,seo', '--throttling-method=simulate', '--disable-full-page-screenshot'];
  if (mode === 'desktop') args.push('--preset=desktop');
  const result = spawnSync('/tmp/opencode/lighthouse/node_modules/.bin/lighthouse', args, { stdio: 'inherit', timeout: 180000 });
  if (result.status !== 0) process.exit(result.status || 1);
}
