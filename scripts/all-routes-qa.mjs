import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';

const base = 'http://127.0.0.1:3000';
const routes = ['/', '/about', '/refund-policy', '/devices', '/contact', '/how-it-works', '/terms', '/privacy-policy', '/subscription', '/faq', '/blog', '/blog/iptv-usa-trends-2027', '/blog/best-iptv-players-firestick', '/blog/nfl-christmas-day-2026', '/blog/nba-christmas-day-2026', '/blog/college-football-playoff-2026-27', '/blog/how-to-set-up-iptv-firestick-usa', '/blog/tivimate-vs-iptv-smarters-pro', '/blog/how-to-fix-iptv-buffering', '/blog/iptv-smart-tv-usa', '/blog/4k-iptv-streaming-usa'];
const widths = [320, 390, 768, 1024, 1440, 1920];
const chrome = spawn('/usr/bin/chromium', ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=9250', '--user-data-dir=/tmp/apollo-all-routes-qa', 'about:blank'], { stdio: 'ignore' });
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
for (let i = 0; i < 40; i += 1) { try { const response = await fetch('http://127.0.0.1:9250/json/list'); if (response.ok) { var target = (await response.json())[0]; break; } } catch {} await delay(250); }
if (!target) throw new Error('Chromium DevTools endpoint unavailable');
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0; const pending = new Map(); const events = new Map();
ws.onmessage = (event) => { const message = JSON.parse(event.data); if (message.id && pending.has(message.id)) { pending.get(message.id)(message); pending.delete(message.id); } else if (message.method) { (events.get(message.method) || []).forEach((resolve) => resolve(message)); } };
const send = (method, params = {}) => new Promise((resolve) => { const requestId = ++id; pending.set(requestId, resolve); ws.send(JSON.stringify({ id: requestId, method, params })); });
const next = (method) => new Promise((resolve) => { const list = events.get(method) || []; list.push(resolve); events.set(method, list); });
await send('Page.enable'); await send('Runtime.enable'); await send('Page.addScriptToEvaluateOnNewDocument', { source: "window.__apolloQaErrors = []; window.addEventListener('error', (event) => window.__apolloQaErrors.push(event.message || 'window error')); window.addEventListener('unhandledrejection', (event) => window.__apolloQaErrors.push(String(event.reason || 'unhandled rejection'))); const originalError = console.error; console.error = (...args) => { window.__apolloQaErrors.push(args.map(String).join(' ')); originalError(...args); };" }); await send('Emulation.setDeviceMetricsOverride', { width: 320, height: 900, deviceScaleFactor: 1, mobile: true });
const rows = [];
for (const route of routes) for (const width of widths) {
  await send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: width < 768 });
  const loaded = next('Page.loadEventFired'); await send('Page.navigate', { url: `${base}${route}` }); await loaded; await delay(100);
  const result = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `(() => ({route: ${JSON.stringify(route)}, width: innerWidth, title: document.title, h1: document.querySelectorAll('h1').length, overflow: document.documentElement.scrollWidth > innerWidth, brokenImages: [...document.images].filter((image) => image.complete && !image.naturalWidth).length, lang: document.documentElement.lang, height: Math.max(document.body.scrollHeight, document.documentElement.scrollHeight), consoleErrors: window.__apolloQaErrors || [], hydrationErrors: (window.__apolloQaErrors || []).filter((error) => /hydration|text content/i.test(error)).length > 0}))()` });
  rows.push(result.result?.result?.value || { route, width, error: 'evaluation failed' });
}
await writeFile('.audit/evidence/all-routes-qa.json', JSON.stringify({ generatedAt: new Date().toISOString(), routes: routes.length, widths, combinations: rows.length, rows }, null, 2));
ws.close(); chrome.kill('SIGTERM'); console.log(JSON.stringify({ combinations: rows.length, overflow: rows.filter((row) => row.overflow).length, brokenImages: rows.reduce((sum, row) => sum + (row.brokenImages || 0), 0), h1Failures: rows.filter((row) => row.h1 !== 1).length }));
