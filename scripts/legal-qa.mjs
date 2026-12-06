import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';

const chrome = spawn('/usr/bin/chromium', ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=9241', '--user-data-dir=/tmp/apollo-legal-qa', 'about:blank'], { stdio: 'ignore' });
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
async function endpoint(path) { for (let i = 0; i < 40; i += 1) { try { const response = await fetch(`http://127.0.0.1:9241${path}`); if (response.ok) return response.json(); } catch {} await delay(250); } throw new Error('Chromium DevTools endpoint was not available'); }
const [target] = await endpoint('/json/list');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0; const pending = new Map(); const waiters = []; const diagnostics = [];
ws.onmessage = event => { const message = JSON.parse(event.data); if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') diagnostics.push(message.params.text || 'console error'); if (message.method === 'Runtime.exceptionThrown') diagnostics.push(message.params.exceptionDetails?.text || 'runtime exception'); if (message.id && pending.has(message.id)) { const item = pending.get(message.id); pending.delete(message.id); message.error ? item.reject(message.error) : item.resolve(message.result); } for (let i = waiters.length - 1; i >= 0; i -= 1) if (waiters[i].method === message.method) waiters.splice(i, 1)[0].resolve(message.params); };
const send = (method, params = {}) => new Promise((resolve, reject) => { const call = ++id; pending.set(call, { resolve, reject }); ws.send(JSON.stringify({ id: call, method, params })); });
const event = method => new Promise(resolve => waiters.push({ method, resolve }));
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
const routes = [['terms', '/terms'], ['privacy', '/privacy-policy'], ['refund', '/refund-policy']];
const result = { generatedAt: new Date().toISOString(), pages: {}, diagnostics: [] };
for (const [kind, route] of routes) {
  result.pages[kind] = [];
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    const loaded = event('Page.loadEventFired'); await send('Page.navigate', { url: `http://127.0.0.1:3000${route}` }); await loaded; await delay(750);
    const evaluation = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(${async () => {
      const imageResponses = await Promise.all([...document.images].map(async image => { const src = image.currentSrc || image.src; try { return [src, (await fetch(src, { method: 'HEAD' })).status]; } catch { return [src, 0]; } }));
      const links = [...document.querySelectorAll('a[href^="/"]')].map(anchor => anchor.getAttribute('href')).filter(href => href && !href.startsWith('#'));
      const statuses = await Promise.all([...new Set(links)].map(async href => [href, (await fetch(href, { method: 'HEAD' })).status]));
      const anchors = [...document.querySelectorAll('.legal-toc a[href^="#"]')].map(anchor => ({ href: anchor.getAttribute('href'), target: Boolean(document.querySelector(anchor.getAttribute('href'))) }));
      const schema = [...document.querySelectorAll('script[type="application/ld+json"]')].map(script => JSON.parse(script.textContent));
      const text = document.body.innerText;
      return { h1: [...document.querySelectorAll('h1')].filter(element => element.offsetParent !== null).length, h2: document.querySelectorAll('h2').length, h3: document.querySelectorAll('h3').length, words: text.trim().split(/\s+/).length, apolloIptv: (text.match(/Apollo IPTV/gi) || []).length, apolloTv: (text.match(/Apollo TV/gi) || []).length, links: statuses.length, statuses, tocCount: anchors.length, tocBroken: anchors.filter(anchor => !anchor.target), schema, brokenImages: imageResponses.filter(([, status]) => status !== 200).map(([src]) => src), overflow: document.documentElement.scrollWidth > innerWidth, footerLegal: ['/privacy-policy', '/terms', '/refund-policy'].every(href => Boolean(document.querySelector(`footer a[href="${href}"]`))) };
    }})()` });
    result.pages[kind].push({ width, ...evaluation.result.value, consoleErrors: diagnostics.length });
    if (kind === 'terms' && width === 390) { const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, fromSurface: true }); await mkdir('qa-screenshots/legal', { recursive: true }); await writeFile('qa-screenshots/legal/terms-390.png', Buffer.from(shot.data, 'base64')); }
    if (kind === 'privacy' && width === 390) { const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, fromSurface: true }); await mkdir('qa-screenshots/legal', { recursive: true }); await writeFile('qa-screenshots/legal/privacy-390.png', Buffer.from(shot.data, 'base64')); }
    if (kind === 'refund' && width === 390) { const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, fromSurface: true }); await mkdir('qa-screenshots/legal', { recursive: true }); await writeFile('qa-screenshots/legal/refund-390.png', Buffer.from(shot.data, 'base64')); }
  }
}
result.diagnostics = diagnostics;
await mkdir('.qa', { recursive: true }); await writeFile('.qa/legal-qa.json', JSON.stringify(result, null, 2)); ws.close(); chrome.kill('SIGTERM');
console.log(JSON.stringify({ pageViewports: Object.fromEntries(Object.entries(result.pages).map(([kind, rows]) => [kind, rows.length])), h1: Object.fromEntries(Object.entries(result.pages).map(([kind, rows]) => [kind, [...new Set(rows.map(row => row.h1))]])), overflow: Object.values(result.pages).flat().filter(row => row.overflow).length, brokenImages: Object.values(result.pages).flat().reduce((sum, row) => sum + row.brokenImages.length, 0), tocBroken: Object.values(result.pages).flat().reduce((sum, row) => sum + row.tocBroken, 0), diagnostics: diagnostics.length }, null, 2));
