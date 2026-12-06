import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';

const chrome = spawn('/usr/bin/chromium', ['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--remote-debugging-port=9223','--user-data-dir=/tmp/apollo-visual-qa','about:blank'], {stdio:'ignore'});
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function endpoint(path) {
  for (let i=0;i<40;i++) {
    try { const response = await fetch(`http://127.0.0.1:9223${path}`); if (response.ok) return response.json(); } catch {}
    await delay(250);
  }
  throw new Error('Chromium DevTools endpoint was not available');
}

const [target] = await endpoint('/json/list');
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve,reject)=>{ws.onopen=resolve;ws.onerror=reject});
let id=0;
const pending=new Map();
const waiters=[];
ws.onmessage=event=>{
  const message=JSON.parse(event.data);
  if(message.id&&pending.has(message.id)){const {resolve,reject}=pending.get(message.id);pending.delete(message.id);message.error?reject(message.error):resolve(message.result);}
  for(let i=waiters.length-1;i>=0;i--)if(waiters[i].method===message.method){waiters.splice(i,1)[0].resolve(message.params);}
};
const send=(method,params={})=>new Promise((resolve,reject)=>{const call=++id;pending.set(call,{resolve,reject});ws.send(JSON.stringify({id:call,method,params}));});
const event=method=>new Promise(resolve=>waiters.push({method,resolve}));

await send('Page.enable'); await send('Runtime.enable'); await send('Network.enable');
const widths=[1920,1440,1024,768,390,320];
const metrics={generatedAt:new Date().toISOString(),pages:{}};
for(const [kind,url] of [['reference','https://www.apollostreamtv.com/'],['local','http://127.0.0.1:3000/']]){
  metrics.pages[kind]={};
  await mkdir(`qa-screenshots/${kind}`,{recursive:true});
  for(const width of widths){
    await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
    const loaded=event('Page.loadEventFired'); await send('Page.navigate',{url}); await loaded; await delay(1000);
    const result=await send('Runtime.evaluate',{returnByValue:true,expression:`(()=>{const selectors=['.site-header','header','main','.hero','.platform-strip','.pricing-section','.intro','.alt','.advantage','.app-preview','.devices-home','.steps','.faq-preview','.final-cta','.footer','footer'];const seen=new Set();return {title:document.title,url:location.href,height:Math.max(document.body.scrollHeight,document.documentElement.scrollHeight),width:document.documentElement.scrollWidth,viewport:innerWidth,sections:selectors.flatMap(selector=>[...document.querySelectorAll(selector)]).filter(el=>!seen.has(el)&&seen.add(el)).map(el=>{const r=el.getBoundingClientRect();return {tag:el.tagName.toLowerCase(),className:typeof el.className==='string'?el.className:'',top:Math.round(r.top+scrollY),height:Math.round(r.height)}}),images:[...document.images].map(img=>({src:img.currentSrc||img.src,complete:img.complete,naturalWidth:img.naturalWidth})),iframes:document.querySelectorAll('iframe').length,lang:document.documentElement.lang}})()`});
    const data=result.result.value; metrics.pages[kind][width]=data;
    const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,fromSurface:true});
    await writeFile(`qa-screenshots/${kind}/home-${width}.png`,Buffer.from(shot.data,'base64'));
  }
}
await writeFile('qa-screenshots/metrics.json',JSON.stringify(metrics,null,2));
ws.close(); chrome.kill('SIGTERM');
console.log(JSON.stringify(metrics,null,2));
