import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
const chrome=spawn('/usr/bin/chromium',['--headless=new','--no-sandbox','--disable-gpu','--hide-scrollbars','--remote-debugging-port=9224','--user-data-dir=/tmp/apollo-template-qa','about:blank'],{stdio:'ignore'});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
async function endpoint(){for(let i=0;i<40;i++){try{const r=await fetch('http://127.0.0.1:9224/json/list');if(r.ok)return(await r.json())[0]}catch{}await delay(250)}throw Error('No CDP endpoint')}
const target=await endpoint(),ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
let id=0;const pending=new Map(),waiters=[];ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.reject(m.error):p.resolve(m.result)}for(let i=waiters.length-1;i>=0;i--)if(waiters[i].method===m.method)waiters.splice(i,1)[0].resolve(m.params)};
const send=(method,params={})=>new Promise((resolve,reject)=>{const call=++id;pending.set(call,{resolve,reject});ws.send(JSON.stringify({id:call,method,params}))});
const event=method=>new Promise(resolve=>waiters.push({method,resolve}));await send('Page.enable');await send('Runtime.enable');
const routes=[['subscription','/subscription'],['devices','/devices'],['blog','/blog'],['article','/blog/apollo-group-tv-on-firestick'],['terms','/terms']];
const report={generatedAt:new Date().toISOString(),pages:{}};
for(const [kind,origin] of [['reference','https://www.apollostreamtv.com'],['local','http://127.0.0.1:3000']])for(const [slug,path] of routes)for(const width of [1440,390]){
  await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});const loaded=event('Page.loadEventFired');await send('Page.navigate',{url:origin+path});await loaded;await delay(750);
  const result=await send('Runtime.evaluate',{returnByValue:true,expression:`({height:Math.max(document.body.scrollHeight,document.documentElement.scrollHeight),width:document.documentElement.scrollWidth,lang:document.documentElement.lang,iframes:document.querySelectorAll('iframe').length,brokenImages:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src)})`});
  report.pages[kind]??={};report.pages[kind][slug]??={};report.pages[kind][slug][width]=result.result.value;
  const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,fromSurface:true});const dir=`qa-screenshots/${kind}/templates`;await mkdir(dir,{recursive:true});await writeFile(`${dir}/${slug}-${width}.png`,Buffer.from(shot.data,'base64'));
}
await writeFile('qa-screenshots/template-metrics.json',JSON.stringify(report,null,2));ws.close();chrome.kill('SIGTERM');console.log(JSON.stringify(report));
