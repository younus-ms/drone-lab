/* selfcheck.mjs — يفتح الملف في Chrome بلا واجهة، يفحص 100 محطة في اللغتين، ويصوّر.
   usage: node tools/selfcheck.mjs [--shots] [--only=ar|en] */
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(new URL(import.meta.url).pathname), '..');
const file = resolve(root, 'dist/drone-lab.html');
const shotsDir = resolve(root, 'shots');
mkdirSync(shotsDir, { recursive: true });

const PORT = 9333;
const args = ['--headless=new', `--remote-debugging-port=${PORT}`, '--no-sandbox', '--disable-dev-shm-usage',
  '--hide-scrollbars', '--force-device-scale-factor=1', '--font-render-hinting=none', 'about:blank'];
const chrome = spawn('google-chrome', args, { stdio: ['ignore', 'ignore', 'pipe'] });
let stderr = '';
chrome.stderr.on('data', d => { stderr += d.toString(); });

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function getWs() {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${PORT}/json/list`);
      const list = await r.json();
      const page = list.find(t => t.type === 'page' && t.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
      await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' }).catch(() => {});
    } catch (e) {}
    await sleep(250);
  }
  throw new Error('chrome did not start: ' + stderr.slice(0, 800));
}

const wsUrl = await getWs();
const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0; const pending = new Map(); const events = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
  else events.push(m);
};
function send(method, params = {}) {
  const id = ++seq;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((res, rej) => {
    pending.set(id, (m) => m.error ? rej(new Error(method + ': ' + m.error.message)) : res(m.result));
    setTimeout(() => { if (pending.has(id)) { pending.delete(id); rej(new Error('timeout ' + method)); } }, 30000);
  });
}

await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
await send('Page.navigate', { url: 'file://' + file + '?lang=ar' });
await sleep(1400);

async function ev(expr) {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails).slice(0, 600));
  return r.result.value;
}

const count = await ev('LAB.stations.length');
console.log('stations loaded:', count);

const result = await ev(`(function(){
  var out={ar:[],en:[],errors:[]};
  ['ar','en'].forEach(function(L){
    LAB.setLang(L);
    out[L]=LAB.selfcheck();
  });
  out.errors=LAB.errors.slice();
  return out;
})()`);

const problems = [];
for (const L of ['ar', 'en']) {
  const rows = result[L] || [];
  if (rows.length !== 100) problems.push(`${L}: only ${rows.length} stations rendered`);
  rows.forEach(r => {
    if (!r.ok) problems.push(`${L} s${r.id}: did not render`);
    if (r.blank) problems.push(`${L} s${r.id}: canvas blank (diff=${r.diff}, var=${r.var})`);
    if (r.var !== null && r.var < 3) problems.push(`${L} s${r.id}: canvas nearly flat (var=${r.var})`);
    Object.entries(r.tiles || {}).forEach(([k, v]) => {
      if (v == null || v === '' || v === '—' || /NaN|Infinity|undefined/.test(v)) problems.push(`${L} s${r.id}: tile ${k} = ${v}`);
    });
  });
}
(result.errors || []).forEach(e => problems.push('runtime error: ' + e));

// فحص تسرّب اللغة: في الوضع الإنجليزي لا حرف عربي في الصفحة خارج زر التبديل
await ev(`LAB.setLang('en')`);
const leak = await ev(`(function(){
  var bad=[]; var nodes=document.querySelectorAll('#view *');
  for (var i=0;i<nodes.length;i++){var n=nodes[i];
    if(n.closest('[data-skip-i18n]'))continue;
    for(var j=0;j<n.children.length;j++){} // skip
    var own=''; for(var k=0;k<n.childNodes.length;k++){if(n.childNodes[k].nodeType===3)own+=n.childNodes[k].nodeValue;}
    if(/[\\u0600-\\u06FF]/.test(own)) bad.push(n.tagName+': '+own.slice(0,60));
  }
  return bad.slice(0,12);
})()`);
if (leak.length) problems.push('Arabic text in English mode: ' + JSON.stringify(leak));

// وفي الوضع العربي: كل محطة يجب أن تحتوي حروفًا عربية في عنوانها
await ev(`LAB.setLang('ar')`);
const arCheck = await ev(`(function(){var bad=[];LAB.stations.forEach(function(s){
  var t=Array.isArray(s.t)?s.t[0]:s.t, i=Array.isArray(s.idea)?s.idea[0]:s.idea, k=Array.isArray(s.take)?s.take[0]:s.take;
  if(!/[\\u0600-\\u06FF]/.test(t)||!/[\\u0600-\\u06FF]/.test(i)||!/[\\u0600-\\u06FF]/.test(k))bad.push(s.id);
});return bad;})()`);
if (arCheck.length) problems.push('stations with missing Arabic text: ' + arCheck.join(','));

// لقطات
if (process.argv.includes('--shots')) {
  const shots = JSON.parse(process.argv.find(a => a.startsWith('--list='))?.slice(7) || '[]');
  const list = shots.length ? shots : [['index', '']];
  for (const [name, hash, lg] of list) {
    await send('Page.navigate', { url: 'file://' + file + '?lang=' + (lg || 'ar') + (hash || '') });
    await sleep(900);
    const s = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(resolve(shotsDir, name + '.png'), Buffer.from(s.data, 'base64'));
    console.log('shot', name);
  }
}

console.log('problems:', problems.length);
problems.slice(0, 40).forEach(p => console.log(' -', p));
ws.close(); chrome.kill();
process.exit(problems.length ? 1 : 0);
