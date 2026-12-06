import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';

const port = 9251;
const chrome = spawn('/usr/bin/chromium', ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${port}`, '--user-data-dir=/tmp/apollo-performance-trace', 'about:blank'], { stdio: 'ignore' });
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let target;
for (let i = 0; i < 40; i += 1) { try { const response = await fetch(`http://127.0.0.1:${port}/json/list`); if (response.ok) { target = (await response.json())[0]; break; } } catch {} await wait(250); }
if (!target) throw new Error('Chromium trace target unavailable');
const ws = new WebSocket(target.webSocketDebuggerUrl); await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
let id = 0; const pending = new Map(); const eventWaiters = new Map();
ws.onmessage = (event) => { const message = JSON.parse(event.data); if (message.id && pending.has(message.id)) { pending.get(message.id)(message); pending.delete(message.id); } else if (message.method) { for (const resolve of eventWaiters.get(message.method) || []) resolve(message); eventWaiters.delete(message.method); } };
const send = (method, params = {}) => new Promise((resolve) => { const requestId = ++id; pending.set(requestId, resolve); ws.send(JSON.stringify({ id: requestId, method, params })); });
const event = (method) => new Promise((resolve) => { const list = eventWaiters.get(method) || []; list.push(resolve); eventWaiters.set(method, list); });
await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable'); await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await send('Tracing.start', { categories: 'devtools.timeline,v8.execute,blink.user_timing,loading', transferMode: 'ReturnAsStream', options: 'record-as-much-as-possible' });
const loaded = event('Page.loadEventFired'); await send('Page.navigate', { url: 'http://127.0.0.1:3000/' }); await loaded; await wait(5000); await send('Tracing.end');
const complete = await event('Tracing.tracingComplete');
let trace = '';
while (true) { const chunk = await send('IO.read', { handle: complete.params.stream, size: 1024 * 1024 }); trace += chunk.result.data || ''; if (chunk.result.eof) break; }
await send('IO.close', { handle: complete.params.stream }); ws.close(); chrome.kill('SIGTERM');
const parsed = JSON.parse(trace); const events = parsed.traceEvents || [];
const longTasks = events.filter((item) => item.dur >= 5000 && ['RunTask', 'FunctionCall', 'EvaluateScript', 'Layout', 'UpdateLayoutTree', 'AnimationFrame'].includes(item.name)).map((item) => ({ durationMs: item.dur / 1000, name: item.name, startMs: item.ts / 1000, url: item.args?.data?.url || '', functionName: item.args?.data?.functionName || '' })).sort((a, b) => b.durationMs - a.durationMs).slice(0, 30);
const resourceEvents = events.filter((item) => ['ResourceSendRequest', 'ResourceWillSendRequest'].includes(item.name)).map((item) => item.args?.data?.url).filter(Boolean);
const traceFile = `.audit/evidence/home-mobile-trace-${process.env.APOLLO_TRACE_LABEL || 'current'}.json`;
const result = { generatedAt: new Date().toISOString(), route: '/', viewport: '390x844', traceEventCount: events.length, longTasks, resourceCount: new Set(resourceEvents).size, topScripts: [...new Set(resourceEvents.filter((url) => /\.js(?:\?|$)/.test(url)))].slice(0, 20), traceFile };
await fs.writeFile(traceFile, JSON.stringify({ summary: result, trace }, null, 2));
console.log(JSON.stringify(result, null, 2));
