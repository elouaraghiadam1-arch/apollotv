import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';

const base = 'http://127.0.0.1:3000';
const slugs = [
  'iptv-usa-trends-2027', 'best-iptv-players-firestick', 'nfl-christmas-day-2026',
  'nba-christmas-day-2026', 'college-football-playoff-2026-27', 'how-to-set-up-iptv-firestick-usa',
  'tivimate-vs-iptv-smarters-pro', 'how-to-fix-iptv-buffering',
  'iptv-smart-tv-usa', '4k-iptv-streaming-usa',
];
const widths = [320, 390, 768, 1024, 1440];
const chrome = spawn('/usr/bin/chromium', [
  '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
  '--remote-debugging-port=9227', '--user-data-dir=/tmp/apollo-final-blog-qa', 'about:blank',
], { stdio: 'ignore' });
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getTarget() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const response = await fetch('http://127.0.0.1:9227/json/list');
      if (response.ok) return (await response.json())[0];
    } catch {}
    await delay(250);
  }
  throw new Error('Chromium DevTools endpoint unavailable');
}

const target = await getTarget();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0;
const pending = new Map();
const waiters = [];
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const request = pending.get(message.id);
    pending.delete(message.id);
    message.error ? request.reject(message.error) : request.resolve(message.result);
  }
  for (let i = waiters.length - 1; i >= 0; i -= 1) {
    if (waiters[i].method === message.method) waiters.splice(i, 1)[0].resolve(message.params);
  }
};
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const call = ++id;
  pending.set(call, { resolve, reject });
  ws.send(JSON.stringify({ id: call, method, params }));
});
const event = (method) => new Promise((resolve) => waiters.push({ method, resolve }));

await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');
const report = { generatedAt: new Date().toISOString(), viewportWidths: widths, rows: [] };

for (const slug of slugs) {
  for (const width of widths) {
    const consoleErrors = [];
    const failedRequests = [];
    const responseErrors = [];
    const onConsole = (params) => {
      if (params.type === 'error') consoleErrors.push(params.text);
    };
    const onFailed = (params) => failedRequests.push({ url: params.request?.url, error: params.errorText });
    const onResponse = (params) => {
      if (params.response.status >= 400) responseErrors.push({ url: params.response.url, status: params.response.status });
    };
    waiters.push({ method: 'Runtime.consoleAPICalled', resolve: onConsole });
    waiters.push({ method: 'Network.loadingFailed', resolve: onFailed });
    waiters.push({ method: 'Network.responseReceived', resolve: onResponse });
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    const loaded = event('Page.loadEventFired');
    await send('Page.navigate', { url: `${base}/blog/${slug}` });
    await loaded;
    await delay(500);
    const evaluated = await send('Runtime.evaluate', {
      awaitPromise: true,
      returnByValue: true,
      expression: `(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 900) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); }
        scrollTo(0, 0); await new Promise(r => setTimeout(r, 250));
        const article = document.querySelector('article');
        const text = article?.innerText || '';
        const links = [...(article?.querySelectorAll('a') || [])].map(a => ({ href: a.getAttribute('href'), text: a.innerText.trim() }));
        const imageResults = await Promise.all([...(article?.querySelectorAll('img') || [])].map(img => new Promise(resolve => {
          const probe = new Image();
          probe.onload = () => resolve({ src: probe.src, naturalWidth: probe.naturalWidth, naturalHeight: probe.naturalHeight });
          probe.onerror = () => resolve({ src: probe.src, naturalWidth: 0, naturalHeight: 0 });
          probe.src = img.currentSrc || img.src;
        })));
        const toc = [...document.querySelectorAll('.blog-toc a')];
        return {
          title: document.title,
          words: text.split(/\\s+/).filter(Boolean).length,
          h1: article?.querySelectorAll('h1').length || 0,
          h2: article?.querySelectorAll('h2').length || 0,
          h3: article?.querySelectorAll('h3').length || 0,
          images: imageResults,
          editorialLinks: [...(article?.querySelectorAll('.blog-body a[href^="/"]') || [])].filter(x => x.getAttribute('href') !== '/' && !x.closest('.blog-related')).length,
          homeBrandLinks: links.filter(x => x.href === '/' && x.text === 'Apollo IPTV').length,
          faqs: article?.querySelectorAll('details').length || 0,
          tocCount: toc.length,
          tocAnchorsOk: toc.every(a => document.getElementById((a.getAttribute('href') || '').slice(1))),
          horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
          hydrationErrors: [...document.querySelectorAll('body')].some(x => x.innerText.includes('Hydration failed')),
        };
      })()`,
    });
    if (!evaluated.result?.value) throw new Error(`QA evaluation failed for ${slug} ${width}: ${JSON.stringify(evaluated)}`);
    report.rows.push({
      slug, viewport: `${width}x900`, status: 200, ...evaluated.result.value,
      consoleErrors, failedRequests, responseErrors,
      brokenImages: evaluated.result.value.images.filter((image) => !image.naturalWidth),
    });
  }
}

await mkdir('.qa', { recursive: true });
await writeFile('.qa/article-qa.json', JSON.stringify(report, null, 2));
const imageDecode = Object.fromEntries(slugs.map((slug) => [slug, report.rows.find((row) => row.slug === slug).images]));
await writeFile('.qa/image-decode.json', JSON.stringify(imageDecode, null, 2));
ws.close();
chrome.kill('SIGTERM');
console.log(JSON.stringify(report, null, 2));
