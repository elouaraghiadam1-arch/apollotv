import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';

const chrome = spawn('/usr/bin/chromium', ['--headless=new', '--no-sandbox', '--disable-gpu', '--remote-debugging-port=9234', '--user-data-dir=/tmp/apollo-faq-qa', 'about:blank'], { stdio: 'ignore' });
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
async function endpoint(path) { for (let i = 0; i < 40; i += 1) { try { const response = await fetch(`http://127.0.0.1:9234${path}`); if (response.ok) return response.json(); } catch {} await delay(250); } throw new Error('Chromium DevTools endpoint was not available'); }
const [target] = await endpoint('/json/list');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0; const pending = new Map(); const waiters = [];
ws.onmessage = event => { const message = JSON.parse(event.data); if (message.id && pending.has(message.id)) { const item = pending.get(message.id); pending.delete(message.id); message.error ? item.reject(message.error) : item.resolve(message.result); } for (let i = waiters.length - 1; i >= 0; i -= 1) if (waiters[i].method === message.method) waiters.splice(i, 1)[0].resolve(message.params); };
const send = (method, params = {}) => new Promise((resolve, reject) => { const call = ++id; pending.set(call, { resolve, reject }); ws.send(JSON.stringify({ id: call, method, params })); });
const event = method => new Promise(resolve => waiters.push({ method, resolve }));
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
const result = { generatedAt: new Date().toISOString(), viewports: [], interactions: {} };
for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
  const loaded = event('Page.loadEventFired'); await send('Page.navigate', { url: 'http://127.0.0.1:3000/faq' }); await loaded; await delay(500);
  const evaluation = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(${async () => {
    await Promise.all([...document.images].map(image => image.complete ? Promise.resolve() : new Promise(resolve => { image.addEventListener('load', resolve, { once: true }); image.addEventListener('error', resolve, { once: true }); setTimeout(resolve, 1500); })));
    const imageResponses = await Promise.all([...document.images].map(async image => { const src = image.currentSrc || image.src; try { return [src, (await fetch(src, { method: 'HEAD' })).status]; } catch { return [src, 0]; } }));
    const links = [...document.querySelectorAll('a[href^="/"]')].map(anchor => anchor.getAttribute('href')).filter(href => href && !href.startsWith('#'));
    const statuses = await Promise.all([...new Set(links)].map(async href => [href, (await fetch(href, { method: 'HEAD' })).status]));
    const schema = [...document.querySelectorAll('script[type="application/ld+json"]')].map(script => JSON.parse(script.textContent));
    const questions = [...document.querySelectorAll('.faq-item button')].map(button => button.textContent.trim());
    const answers = [...document.querySelectorAll('.faq-item p')].map(answer => answer.textContent.trim());
    const visibleText = document.body.innerText;
    return { h1: [...document.querySelectorAll('h1')].filter(element => element.offsetParent !== null).length, h2: document.querySelectorAll('h2').length, h3: document.querySelectorAll('h3').length, categories: document.querySelectorAll('.faq-category').length, faqCount: questions.length, faqAnswers: answers.length, uniqueQuestions: new Set(questions).size, answersInHtml: answers.filter(Boolean).length, words: visibleText.trim().split(/\s+/).length, apolloIptv: (visibleText.match(/Apollo IPTV/gi) || []).length, apolloTv: (visibleText.match(/Apollo TV/gi) || []).length, homepageBrand: [...document.querySelectorAll('a[href="/"]')].map(anchor => anchor.textContent.trim()), schema, overflow: document.documentElement.scrollWidth > innerWidth, images: imageResponses.filter(([, status]) => status !== 200).length, brokenImageSrcs: imageResponses.filter(([, status]) => status !== 200).map(([src]) => src), statuses };
  }})()` });
  result.viewports.push({ width, ...evaluation.result.value });
  if (width === 390) {
    const interaction = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(${async () => { const faq = document.querySelector('.faq-item button'); faq.focus(); const focusedBefore = document.activeElement === faq; faq.click(); await new Promise(resolve => setTimeout(resolve, 50)); const expanded = faq.getAttribute('aria-expanded'); const answerVisible = !faq.parentElement.querySelector('p').hidden; return { focusedBefore, expanded, answerVisible }; }})()` });
    result.interactions = interaction.result.value;
  }
}
await mkdir('.qa', { recursive: true }); await writeFile('.qa/faq-qa.json', JSON.stringify(result, null, 2)); ws.close(); chrome.kill('SIGTERM');
console.log(JSON.stringify({ viewports: result.viewports.length, h1: [...new Set(result.viewports.map(row => row.h1))], categories: [...new Set(result.viewports.map(row => row.categories))], faqCounts: [...new Set(result.viewports.map(row => row.faqCount))], faqAnswers: [...new Set(result.viewports.map(row => row.faqAnswers))], overflow: result.viewports.filter(row => row.overflow).length, brokenImages: result.viewports.reduce((sum, row) => sum + row.images, 0), interactions: result.interactions }, null, 2));
