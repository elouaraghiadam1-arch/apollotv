import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';

const chrome = spawn('/usr/bin/chromium', ['--headless=new', '--no-sandbox', '--disable-gpu', '--remote-debugging-port=9230', '--user-data-dir=/tmp/apollo-devices-qa', 'about:blank'], { stdio: 'ignore' });
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
async function endpoint(path) {
  for (let i = 0; i < 40; i += 1) {
    try { const response = await fetch(`http://127.0.0.1:9230${path}`); if (response.ok) return response.json(); } catch {}
    await delay(250);
  }
  throw new Error('Chromium DevTools endpoint was not available');
}
const [target] = await endpoint('/json/list');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0;
const pending = new Map();
const waiters = [];
ws.onmessage = event => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const item = pending.get(message.id); pending.delete(message.id);
    message.error ? item.reject(message.error) : item.resolve(message.result);
  }
  for (let i = waiters.length - 1; i >= 0; i -= 1) if (waiters[i].method === message.method) waiters.splice(i, 1)[0].resolve(message.params);
};
const send = (method, params = {}) => new Promise((resolve, reject) => { const call = ++id; pending.set(call, { resolve, reject }); ws.send(JSON.stringify({ id: call, method, params })); });
const event = method => new Promise(resolve => waiters.push({ method, resolve }));
await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');

const widths = [320, 390, 768, 1024, 1440, 1920];
const result = { generatedAt: new Date().toISOString(), viewports: [], interactions: {} };
for (const width of widths) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
  const loaded = event('Page.loadEventFired');
  await send('Page.navigate', { url: 'http://127.0.0.1:3000/devices' });
  await loaded;
  await delay(500);
  const evaluation = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(${async () => {
    const local = [...document.querySelectorAll('a[href^="/"]')].map(anchor => anchor.getAttribute('href')).filter(href => href && !href.startsWith('#'));
    const statuses = await Promise.all([...new Set(local)].map(async href => [href, (await fetch(href, { method: 'HEAD' })).status]));
    return { h1: [...document.querySelectorAll('h1')].filter(element => element.offsetParent !== null).length, h2: document.querySelectorAll('h2').length, h3: document.querySelectorAll('h3').length, overflow: document.documentElement.scrollWidth > innerWidth, tableRows: document.querySelectorAll('.device-table tbody tr').length, faqCount: document.querySelectorAll('.faq-item button').length, images: [...document.images].filter(image => !image.complete || !image.naturalWidth).length, homepageAnchors: [...document.querySelectorAll('a[href="/"]')].map(anchor => anchor.textContent.trim()), statuses };
  }})()` });
  result.viewports.push({ width, ...evaluation.result.value });
  if (width === 390) {
    const interaction = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(${async () => { const menu = document.querySelector('.menu-button'); menu?.click(); await new Promise(resolve => setTimeout(resolve, 50)); const menuOpen = menu?.getAttribute('aria-expanded'); const faq = document.querySelector('.faq-item button'); faq?.click(); await new Promise(resolve => setTimeout(resolve, 50)); return { menuOpen, faqExpanded: faq?.getAttribute('aria-expanded') }; }})()` });
    result.interactions = interaction.result.value;
  }
}
await mkdir('.qa', { recursive: true });
await writeFile('.qa/devices-qa.json', JSON.stringify(result, null, 2));
ws.close();
chrome.kill('SIGTERM');
console.log(JSON.stringify({ viewports: result.viewports.length, h1: [...new Set(result.viewports.map(row => row.h1))], tableRows: [...new Set(result.viewports.map(row => row.tableRows))], faqCounts: [...new Set(result.viewports.map(row => row.faqCount))], overflow: result.viewports.filter(row => row.overflow).length, interactions: result.interactions }, null, 2));
