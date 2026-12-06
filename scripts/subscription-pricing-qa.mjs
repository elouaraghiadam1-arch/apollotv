import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';

const chrome = spawn('/usr/bin/chromium', ['--headless=new', '--no-sandbox', '--disable-gpu', '--remote-debugging-port=9228', '--user-data-dir=/tmp/apollo-subscription-qa', 'about:blank'], { stdio: 'ignore' });
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
async function endpoint(path) {
  for (let i = 0; i < 40; i += 1) {
    try { const response = await fetch(`http://127.0.0.1:9228${path}`); if (response.ok) return response.json(); } catch {}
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
    const item = pending.get(message.id);
    pending.delete(message.id);
    message.error ? item.reject(message.error) : item.resolve(message.result);
  }
  for (let i = waiters.length - 1; i >= 0; i -= 1) if (waiters[i].method === message.method) waiters.splice(i, 1)[0].resolve(message.params);
};
const send = (method, params = {}) => new Promise((resolve, reject) => { const call = ++id; pending.set(call, { resolve, reject }); ws.send(JSON.stringify({ id: call, method, params })); });
const event = method => new Promise(resolve => waiters.push({ method, resolve }));
await send('Page.enable');
await send('Runtime.enable');
await send('Network.enable');

const expected = { 1: [23, 37, 47, 67], 2: [39, 63, 80, 114], 3: [78, 126, 160, 228], 4: [117, 189, 240, 342] };
const pages = ['/subscription', '/'];
const widths = [320, 390, 768, 1024, 1440, 1920];
const result = { generatedAt: new Date().toISOString(), pricingChecks: [], whatsappChecks: [], viewports: [], interactions: {} };

for (const route of pages) {
  for (const width of widths) {
    await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    const loaded = event('Page.loadEventFired');
    await send('Page.navigate', { url: `http://127.0.0.1:3000${route}` });
    await loaded;
    await delay(500);
    const evaluation = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(${async () => {
      const clean = value => value.replace(/\s+/g, ' ').trim();
      const local = [...document.querySelectorAll('a[href^="/"]')].map(anchor => anchor.getAttribute('href')).filter(href => href && !href.startsWith('#'));
      const statuses = await Promise.all([...new Set(local)].map(async href => [href, (await fetch(href, { method: 'HEAD' })).status]));
      return {
        h1: [...document.querySelectorAll('h1')].filter(element => element.offsetParent !== null).length,
        overflow: document.documentElement.scrollWidth > innerWidth,
        images: [...document.images].filter(image => !image.complete || !image.naturalWidth).length,
        prices: [...document.querySelectorAll('.price-card')].map(card => clean(card.querySelector('.price b')?.textContent || '')),
        links: [...document.querySelectorAll('.price-card a[href^="https://wa.me/"]')].map(anchor => decodeURIComponent(anchor.href)),
        faqCount: document.querySelectorAll('.faq-item button').length,
        statuses,
      };
    }})()` });
    const data = evaluation.result.value;
    result.viewports.push({ route, width, ...data });
    if (route === '/subscription' && width === 390) {
      const interaction = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(${async () => {
        const menu = document.querySelector('.menu-button');
        menu?.click();
        await new Promise(resolve => setTimeout(resolve, 50));
        const menuOpen = menu?.getAttribute('aria-expanded');
        const secondTab = document.querySelector('.device-tabs button:nth-child(2)');
        secondTab?.click();
        await new Promise(resolve => setTimeout(resolve, 50));
        const selectedDeviceText = document.querySelector('.price-context')?.textContent || '';
        const faq = document.querySelector('.faq-item button');
        faq?.click();
        await new Promise(resolve => setTimeout(resolve, 50));
        return { menuOpen, selectedDeviceText, faqExpanded: faq?.getAttribute('aria-expanded') };
       }})()` });
      result.interactions = interaction.result.value;
    }
  }
  for (let devices = 1; devices <= 4; devices += 1) {
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 900, deviceScaleFactor: 1, mobile: false });
    const loaded = event('Page.loadEventFired');
    await send('Page.navigate', { url: `http://127.0.0.1:3000${route}` });
    await loaded;
    await delay(250);
    if (devices > 1) await send('Runtime.evaluate', { expression: `document.querySelector('.device-tabs button:nth-child(${devices})')?.click()` });
    await delay(100);
    const evaluation = await send('Runtime.evaluate', { returnByValue: true, expression: `(()=>({prices:[...document.querySelectorAll('.price-card')].map(card=>card.querySelector('.price b')?.textContent.trim()),links:[...document.querySelectorAll('.price-card a[href^="https://wa.me/"]')].map(a=>decodeURIComponent(a.href))}))()` });
    const data = evaluation.result.value;
    data.prices.forEach((price, index) => result.pricingChecks.push({ route, devices, months: [1, 3, 6, 12][index], actual: price, expected: `$${expected[devices][index]}`, pass: price === `$${expected[devices][index]}` }));
     data.links.forEach((link, index) => { const expectedPrice = expected[devices][index]; const months = [1, 3, 6, 12][index]; const duration = `${months}-month`; const deviceLabel = `${devices} device${devices === 1 ? '' : 's'}`; const expectedMessage = `Hi Apollo IPTV! I'd like the ${duration} plan for ${deviceLabel} ($${expectedPrice} USD). How can I pay?`; const pass = link.startsWith('https://wa.me/212753936672?') && decodeURIComponent(link).includes(expectedMessage); result.whatsappChecks.push({ route, devices, months, pass, link }); });
  }
}

await mkdir('.qa', { recursive: true });
await writeFile('.qa/subscription-pricing-qa.json', JSON.stringify(result, null, 2));
ws.close();
chrome.kill('SIGTERM');
console.log(JSON.stringify({ pricingChecks: result.pricingChecks.length, pricingPassed: result.pricingChecks.filter(item => item.pass).length, whatsappChecks: result.whatsappChecks.length, whatsappPassed: result.whatsappChecks.filter(item => item.pass).length, viewports: result.viewports.length, interactions: result.interactions }, null, 2));
