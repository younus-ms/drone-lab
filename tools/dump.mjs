import { spawn } from 'node:child_process';
import { dirname, resolve } from 'node:path';
const PORT=9335, file=resolve(dirname(new URL(import.meta.url).pathname),'../dist/drone-lab.html');
const chrome=spawn('google-chrome',['--headless=new',`--remote-debugging-port=${PORT}`,'--no-sandbox','--disable-dev-shm-usage','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ws;
for(let i=0;i<60;i++){try{const l=await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();const p=l.find(t=>t.type==='page');if(p){ws=p.webSocketDebuggerUrl;break;}}catch(e){}await sleep(250);}
const sock=new WebSocket(ws); await new Promise(r=>sock.onopen=r);
let id=0;const pend=new Map();
sock.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pend.has(m.id)){pend.get(m.id)(m);pend.delete(m.id);}};
const send=(method,params={})=>{const i=++id;sock.send(JSON.stringify({id:i,method,params}));return new Promise(r=>pend.set(i,r));};
await send('Page.enable');await send('Runtime.enable');
await send('Page.navigate',{url:'file://'+file});
await sleep(1200);
const r=await send('Runtime.evaluate',{expression:`JSON.stringify(LAB.stations.map(s=>({id:s.id,cat:s.cat,t:s.t,eq:s.eq,take:s.take,simp:s.simp,src:s.src,tiles:(s.tiles||[]).map(x=>x.l)})))`,returnByValue:true});
process.stdout.write(r.result.result.value);
sock.close();chrome.kill();
