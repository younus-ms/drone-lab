/* check-plain.mjs — يفحص قسم «شرح مبسط» في كل محطة، ويصوّر عند الطلب.
   usage: node tools/check-plain.mjs --lang=ar [--ids=1,2] [--shot=/path/prefix] */
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(new URL(import.meta.url).pathname), '..');
const file = resolve(root, 'dist/drone-lab.html');
const arg = k => (process.argv.find(a => a.startsWith('--' + k + '=')) || '').split('=').slice(1).join('=');
const lang = arg('lang') || 'ar';
const ids = (arg('ids') || '').split(',').filter(Boolean).map(Number);
const shot = arg('shot');
const PORT = 9337;
const chrome = spawn('google-chrome', ['--headless=new', `--remote-debugging-port=${PORT}`, '--no-sandbox',
  '--disable-dev-shm-usage', '--hide-scrollbars', '--force-device-scale-factor=1', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let wsUrl;
for (let i = 0; i < 80; i++) {
  try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    const p = l.find(t => t.type === 'page'); if (p) { wsUrl = p.webSocketDebuggerUrl; break; } } catch (e) {}
  await sleep(250);
}
const ws = new WebSocket(wsUrl);
await new Promise(r => ws.onopen = r);
let seq = 0; const pend = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); } };
const send = (method, params = {}) => { const i = ++seq; ws.send(JSON.stringify({ id: i, method, params })); return new Promise(r => pend.set(i, r)); };
const ev = async expr => {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
  if (r.result && r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 400));
  return r.result.result.value;
};
await send('Page.enable'); await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });

const out = [];
for (const id of ids) {
  await send('Page.navigate', { url: `file://${file}?lang=${lang}#s${id}` });
  await sleep(700);
  const before = await ev(`(function(){var d=document.querySelector('details.plain');
    if(!d) return {exists:false};
    return {exists:true,open:d.open,summary:d.querySelector('summary').textContent.trim(),
      paras:d.querySelectorAll('.plainbody p').length,
      words:(d.querySelector('.plainbody').textContent||'').trim().split(/\\s+/).length,
      firstPara:(d.querySelector('.plainbody p')||{}).textContent.slice(0,70),
      tiles:Array.prototype.map.call(document.querySelectorAll('#tiles b'),function(b){return b.dataset.k+'='+b.textContent;}).join(' | ')};})()`);
  if (shot) {
    const s = await send('Page.captureScreenshot', { format: 'png' });
    mkdirSync(dirname(resolve(shot)), { recursive: true });
    writeFileSync(resolve(`${shot}-s${id}-collapsed.png`), Buffer.from(s.result.data, 'base64'));
  }
  await ev(`(function(){var s=document.querySelector('details.plain summary'); if(s) s.click(); return 1;})()`);
  await sleep(250);
  const after = await ev(`(function(){var d=document.querySelector('details.plain'); if(!d) return {open:null,h:0};
    return {open:d.open, h:d.getBoundingClientRect().height};})()`);
  if (shot) {
    const s = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(resolve(`${shot}-s${id}-open.png`), Buffer.from(s.result.data, 'base64'));
  }
  out.push({ id, ...before, openAfterClick: after.open, heightOpen: Math.round(after.h) });
}
const errs = await ev('JSON.stringify(LAB.errors)');
console.log(JSON.stringify({ lang, errs: JSON.parse(errs), rows: out }, null, 1));
ws.close(); chrome.kill();
