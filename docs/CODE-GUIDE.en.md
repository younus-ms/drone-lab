# Code guide — Drone Lab

## Project shape

```
drone-lab/
├── stations/        one file per station: s001.js … s100.js
├── core/
│   ├── engine.js    routing, language, station rendering, number tiles, self-check
│   ├── formulas.js  shared physics: ISA, hover power, FSPL, haversine, GSD …
│   └── draw.js      canvas library: axes, curves, arrows, rotor, quad, battery
├── styles.css       all styling, no external framework
├── template.html    shell with /*STYLES*/ /*ENGINE*/ /*FORMULAS*/ /*DRAW*/ /*STATIONS*/ slots
├── build.mjs        bundles everything into dist/drone-lab.html
├── tools/
│   ├── selfcheck.mjs  opens the file in headless Chrome and checks all 100 stations in both languages
│   └── dump.mjs       exports station data to JSON (used to generate SOURCES.md)
└── dist/drone-lab.html  the single file you double-click
```

## The station contract

Each station file calls `S({...})` once:

| Field | Meaning |
|---|---|
| `id` | 1–100, sets the `#s<id>` link and the index order |
| `cat` | group key (`flight`, `thrust`, `energy`, `range`, `payload`, `control`, `nav`, `link`, `sense`, `rules`, `ops`) |
| `t` | title `[Arabic, English]` |
| `cap` | caption under the drawing |
| `idea` | the idea in two sentences |
| `plain` | `[Arabic, English]` — the plain explanation for a non-specialist, 3–4 paragraphs separated by `\n\n`. Rendered as a collapsed section titled "Plain explanation" right after the idea line |
| `eq` | the equation as displayed, one line each, always rendered LTR |
| `legend` | symbol legend, Latin |
| `params` | controls: `{k, l:[ar,en], u, min, max, step, def, d}` |
| `calc(p)` | returns the numbers; called on every change and on render |
| `tiles` | the number panel: `{k, l, u, d, fmt}`; `fmt: 'time'` or `'text'` |
| `draw(g, p, r)` | the drawing; `g` is the graphics library, `p` the control values, `r` the `calc` result |
| `take` | takeaway |
| `simp` | what is simplified here (shown in a distinct box) |
| `src` | the source, verbatim |

**Hard rule:** no hand-typed number in a drawing or a sentence. Every displayed value comes from `calc(p)` or from `r` inside `draw`. Static prose only quotes approximate figures as "about".

## The engine (`core/engine.js`)

- Plain explanation: `plainBlock()` splits the text on blank lines and builds a collapsed `<details>`, using the same `rich()` helper as the other prose so Latin text inside Arabic stays isolated.

- Language: `ar` by default, `?lang=` in the URL, or the last choice stored in `localStorage` under `dronelab.lang`.
- Hash routing: `#s37` shows a station, no hash shows the index; `hashchange` re-renders.
- Index: one card per station, and the figure on the card comes from `tiles[0]` through the same `calc`, so a caption cannot disagree with its number.
- Station view: builds the DOM once, then `refresh()` recomputes `calc`, updates the tiles and redraws the canvas.
- Mixed text: any `{...}` inside Arabic prose is wrapped in an isolated `<bdi class="bdi">`, which is how bidi is handled in the interface.
- `LAB.selfcheck()` returns, per station, whether it rendered, whether the canvas is non-blank (count of pixels differing from the background) and every tile value.

## The drawing library (`core/draw.js`)

`new Gfx(ctx, W, H, lang)`, then:

- `clear()`, `map()`, `text()`, `num()` — `num` always draws digits LTR in a monospace face, with the unit as a separate call.
- `line`, `area`, `dot`, `arrow`, `hline`, `vline`, `box`, `tag`, `dimline`.
- `chart({x, y, series, marks, legend})` — axes with tick values derived from the range and decimals derived from the tick step.
- `plot(fn, x0, x1, y0, y1, o)` — a single curve with a mark at the operating point.
- `rotor`, `quad`, `battery` — schematic aircraft parts.

Drawing rule: Arabic text and a number are never combined in one `fillText`. The number goes through `num` at a computed coordinate, which is what keeps digits from reordering inside Arabic labels on the canvas.

## Build

`node build.mjs` reads `stations/*.js` in order, concatenates `core/engine.js`, `core/formulas.js`, `core/draw.js` and the stations into `template.html`, and writes `dist/drone-lab.html`. No dependencies, no minification, so the output stays readable and editable.

## Self-check

`node tools/selfcheck.mjs`:
1. Opens `dist/drone-lab.html` in headless Chrome over CDP.
2. Switches to `ar` then `en` and calls `LAB.selfcheck()` each time.
3. Checks 100 stations, a non-blank canvas, sufficient variance, every tile filled, no `NaN`, no console errors.
4. Checks language leakage: no Arabic character in English mode outside the toggle button.
5. With `--shots --list='[["name","#s12","ar"]]'` it saves screenshots into `shots/`.

## Adding a station

1. Copy the nearest station file and change `id`, `cat` and the prose.
2. Write `calc` so it returns every number you display.
3. Draw in `draw` from `r` only.
4. Run `node build.mjs && node tools/selfcheck.mjs`.
