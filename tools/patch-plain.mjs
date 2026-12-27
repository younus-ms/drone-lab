/* patch-plain.mjs — inserts a `plain:[ar,en]` field right after the idea line of each station file.
   usage: node tools/patch-plain.mjs /tmp/plain-batch.json   ({"1":["ar text","en text"], ...}) */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const root = resolve(dirname(new URL(import.meta.url).pathname), '..');
const data = JSON.parse(readFileSync(process.argv[2], 'utf8'));
let done = 0, skipped = [];
for (const [id, pair] of Object.entries(data)) {
  const f = join(root, 'stations', 's' + String(id).padStart(3, '0') + '.js');
  let src = readFileSync(f, 'utf8');
  const line = 'plain:[' + JSON.stringify(pair[0]) + ',' + JSON.stringify(pair[1]) + '],';
  if (/\nplain:\[/.test(src)) {
    src = src.replace(/\nplain:\[[\s\S]*?\],\n/, '\n' + line + '\n');
    writeFileSync(f, src); done++; continue;
  }
  const m = /^idea:.*\n/m.exec(src);
  if (!m) { skipped.push(id + ' (no idea line)'); continue; }
  const at = m.index + m[0].length;
  src = src.slice(0, at) + line + '\n' + src.slice(at);
  writeFileSync(f, src); done++;
}
console.log('patched', done, skipped.length ? 'skipped: ' + skipped.join(', ') : '');
