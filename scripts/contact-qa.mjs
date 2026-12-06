import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';

const chrome = spawn('/usr/bin/chromium', ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=9239', '--user-data-dir=/tmp/apollo-contact-qa', 'about:blank'], { stdio: 'ignore' });
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
async function endpoint(path) { for (let i = 0; i < 40; i += 1) { try { const response = await fetch(`http://127.0.0.1:9239${path}`); if (response.ok) return response.json(); } catch {} await delay(250); } throw new Error('Chromium DevTools endpoint was not available'); }
const [target] = await endpoint('/json/list');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0; const pending = new Map(); const waiters = []; const diagnostics = [];
ws.onmessage = event => { const message = JSON.parse(event.data); if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') diagnostics.push(message.params.text || 'console error'); if (message.method === 'Runtime.exceptionThrown') diagnostics.push(message.params.exceptionDetails?.text || 'runtime exception'); if (message.id && pending.has(message.id)) { const item = pending.get(message.id); pending.delete(message.id); message.error ? item.reject(message.error) : item.resolve(message.result); } for (let i = waiters.length - 1; i >= 0; i -= 1) if (waiters[i].method === message.method) waiters.splice(i, 1)[0].resolve(message.params); };
const send = (method, params = {}) => new Promise((resolve, reject) => { const call = ++id; pending.set(call, { resolve, reject }); ws.send(JSON.stringify({ id: call, method, params })); });
const event = method => new Promise(resolve => waiters.push({ method, resolve }));
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
const result = { generatedAt: new Date().toISOString(), viewports: [], interactions: {} };
for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
  const loaded = event('Page.loadEventFired'); await send('Page.navigate', { url: 'http://127.0.0.1:3000/contact' }); await loaded; await delay(750);
  const evaluation = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(${async () => {
    const imageResponses = await Promise.all([...document.images].map(async image => { const src = image.currentSrc || image.src; try { return [src, (await fetch(src, { method: 'HEAD' })).status]; } catch { return [src, 0]; } }));
    const links = [...document.querySelectorAll('a[href^="/"]')].map(anchor => anchor.getAttribute('href')).filter(href => href && !href.startsWith('#'));
    const statuses = await Promise.all([...new Set(links)].map(async href => [href, (await fetch(href, { method: 'HEAD' })).status]));
    const schema = [...document.querySelectorAll('script[type="application/ld+json"]')].map(script => JSON.parse(script.textContent));
    const text = document.body.innerText;
    const whatsappLinks = [...document.querySelectorAll('a[href*="wa.me"]')].map(anchor => ({ href: anchor.getAttribute('href'), text: anchor.textContent.trim(), label: anchor.getAttribute('aria-label') }));
    const questions = [...document.querySelectorAll('.faq-item button')].map(button => button.textContent.trim());
    const answers = [...document.querySelectorAll('.faq-item p')].map(answer => answer.textContent.trim());
    return { h1: [...document.querySelectorAll('h1')].filter(element => element.offsetParent !== null).length, h2: document.querySelectorAll('h2').length, h3: document.querySelectorAll('h3').length, words: text.trim().split(/\s+/).length, apolloIptv: (text.match(/Apollo IPTV/gi) || []).length, apolloTv: (text.match(/Apollo TV/gi) || []).length, homepageBrand: [...document.querySelectorAll('a[href="/"]')].map(anchor => anchor.textContent.trim()), faqCount: questions.length, faqAnswers: answers.length, uniqueQuestions: new Set(questions).size, whatsappLinks, schema, links: statuses.length, statuses, brokenImages: imageResponses.filter(([, status]) => status !== 200).map(([src]) => src), overflow: document.documentElement.scrollWidth > innerWidth, overflowElements: [...document.querySelectorAll('*')].filter(element => element.scrollWidth > element.clientWidth + 1).slice(0, 8).map(element => ({ tag: element.tagName, className: element.className, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth })) };
  }})()` });
  result.viewports.push({ width, ...evaluation.result.value, consoleErrors: diagnostics.length });
  if (width === 390) {
    const interaction = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(${async () => { const menu = document.querySelector('.menu-button'); menu?.click(); await new Promise(resolve => setTimeout(resolve, 50)); const faq = document.querySelector('.faq-item button'); faq?.focus(); const focusedBefore = document.activeElement === faq; faq?.click(); await new Promise(resolve => setTimeout(resolve, 50)); return { menuExpanded: menu?.getAttribute('aria-expanded'), mobileNavPresent: Boolean(document.querySelector('#mobile-nav')), focusedBefore, faqExpanded: faq?.getAttribute('aria-expanded'), answerVisible: faq ? !faq.parentElement.querySelector('p').hidden : false }; }})()` });
    result.interactions = interaction.result.value;
  }
}
await mkdir('.qa', { recursive: true }); await writeFile('.qa/contact-qa.json', JSON.stringify(result, null, 2)); ws.close(); chrome.kill('SIGTERM');
console.log(JSON.stringify({ viewports: result.viewports.length, h1: [...new Set(result.viewports.map(row => row.h1))], faqCounts: [...new Set(result.viewports.map(row => row.faqCount))], faqAnswers: [...new Set(result.viewports.map(row => row.faqAnswers))], overflow: result.viewports.filter(row => row.overflow).length, brokenImages: result.viewports.reduce((sum, row) => sum + row.brokenImages.length, 0), whatsappNumbers: [...new Set(result.viewports.flatMap(row => row.whatsappLinks.map(link => link.href)))], interactions: result.interactions }, null, 2));
