/* build.mjs — يجمع المصادر في ملف HTML واحد يعمل بلا إنترنت */
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const root = dirname(new URL(import.meta.url).pathname);
const rd = (p) => readFileSync(p.startsWith('/') ? p : join(root, p), 'utf8');

const files = readdirSync(join(root, 'stations')).filter(f => /^s\d{3}\.js$/.test(f)).sort();
const stations = files.map(f => `/* ---- ${f} ---- */\n` + rd(join(root, 'stations', f))).join('\n');

const engine = rd('core/engine.js');
const draw = rd('core/draw.js');
const formulas = rd('core/formulas.js');
const css = rd('styles.css');
let tpl = rd('template.html');

tpl = tpl.replace('/*STYLES*/', () => css)
         .replace('/*ENGINE*/', () => engine)
         .replace('/*FORMULAS*/', () => formulas)
         .replace('/*DRAW*/', () => draw)
         .replace('/*STATIONS*/', () => stations)
         .replace('/*BOOT*/', () => '/* boot inside engine */');

mkdirSync(join(root, 'dist'), { recursive: true });
const out = join(root, 'dist', 'drone-lab.html');
writeFileSync(out, tpl, 'utf8');
const kb = (statSync(out).size / 1024).toFixed(1);
console.log(`built ${out}  stations=${files.length}  ${kb} KB`);
if (files.length !== 100) console.log(`WARNING: expected 100 station files, found ${files.length}`);
