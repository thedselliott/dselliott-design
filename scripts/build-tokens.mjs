// Generates src/styles/tokens.css from tokens/tokens.json (the Figma library export).
//   node scripts/build-tokens.mjs          write the CSS
//   node scripts/build-tokens.mjs --check  fail if the CSS is out of date, or if any
//                                          pairing in tokens/contrast-pairs.json drops
//                                          below its WCAG minimum in Light or Dark
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const SRC = 'tokens/tokens.json';
const PAIRS = 'tokens/contrast-pairs.json';
const OUT = 'src/styles/tokens.css';
const DESKTOP_MIN = '1024px'; // Layout collection: Mobile values below this width, Desktop values at and above

const t = JSON.parse(readFileSync(SRC, 'utf8'));
const C = t.collections;
const cssName = (name) => '--' + name.replace(/[/ ·]+/g, '-').replace(/[^a-z0-9-]/gi, '').replace(/-+/g, '-').toLowerCase();
const ref = (alias) => `var(${cssName(alias)})`;

// Units by token name
const unit = (name, v) => {
  if (typeof v !== 'number') return v;
  if (name.startsWith('duration/')) return `${v}ms`;
  if (/^(scale|frame-rate|spring)\//.test(name)) return `${v}`;
  return `${v}px`;
};
const value = (name, v) => (v && typeof v === 'object' && 'alias' in v ? ref(v.alias) : unit(name, v));
const block = (sel, lines, indent = '') =>
  `${indent}${sel} {\n${lines.map((l) => `${indent}  ${l}`).join('\n')}\n${indent}}\n`;

const lines = { root: [], light: [], dark: [], mobile: [], desktop: [] };

// Single-mode collections
for (const col of ['Primitives', 'Spacing', 'Effects', 'Motion']) {
  for (const [name, v] of Object.entries(C[col].variables)) {
    if (v.type === 'BOOLEAN') continue;
    lines.root.push(`${cssName(name)}: ${value(name, v.values.Value)};`);
  }
}
// Color: Light and Dark
for (const [name, v] of Object.entries(C.Color.variables)) {
  if (v.type !== 'COLOR') continue; // mode/show-in-* are Figma-only visibility switches
  lines.light.push(`${cssName(name)}: ${value(name, v.values.Light)};`);
  lines.dark.push(`${cssName(name)}: ${value(name, v.values.Dark)};`);
}
// Layout: Mobile first, Desktop at DESKTOP_MIN
for (const [name, v] of Object.entries(C.Layout.variables)) {
  lines.mobile.push(`${cssName(name)}: ${unit(name, v.values.Mobile)};`);
  lines.desktop.push(`${cssName(name)}: ${unit(name, v.values.Desktop)};`);
}

// Effect styles → box-shadow tokens
const shadows = [];
for (const [name, e] of Object.entries(t.effectStyles)) {
  const id = `--shadow-${cssName(name).slice(2)}`;
  if (e.offset) {
    const d = `var(${cssName(e.offset)})`;
    const n = `var(${cssName(e.offset + '-inverse')})`;
    shadows.push(`${id}: ${d} ${d} 0 0 var(--color-offset-bottom), ${n} ${n} 0 0 var(--color-offset-top);`);
  } else {
    shadows.push(`${id}: ${e.x}px ${e.y}px 0 0 ${ref(e.color)};`);
  }
}

// Text styles → font tokens + one utility class per Figma text style
const FAMILY = {
  'Funnel Display': "'Funnel Display Variable', 'Funnel Display', system-ui, sans-serif",
  Lato: "'Lato', system-ui, sans-serif",
  'Nothing You Could Do': "'Nothing You Could Do', cursive",
};
const WEIGHT = { Regular: 400, Italic: 400, SemiBold: 600, Bold: 700, ExtraBold: 800, Black: 900 };
const fontVars = Object.entries(FAMILY).map(([f, stack]) => `--font-${cssName(f).slice(2)}: ${stack};`);
const classes = [];
for (const [name, s] of Object.entries(t.textStyles)) {
  const lh = s.lineHeight.unit === 'AUTO' ? 'normal' : s.lineHeight.unit === 'PERCENT' ? `${+(s.lineHeight.value / 100).toFixed(3)}` : `${s.lineHeight.value}px`;
  const ls = s.letterSpacing.unit === 'PERCENT' ? (s.letterSpacing.value ? `${+(s.letterSpacing.value / 100).toFixed(4)}em` : 'normal') : `${s.letterSpacing.value}px`;
  // Each text style as variables too, so a responsive style can switch between them (e.g. page titles).
  const v = `--text-${cssName(name).slice(2)}`;
  lines.root.push(
    `${v}-family: var(--font-${cssName(s.fontFamily).slice(2)});`, `${v}-weight: ${WEIGHT[s.fontStyle] ?? 400};`,
    `${v}-size: ${+s.fontSize.toFixed(2)}px;`, `${v}-line-height: ${lh};`, `${v}-letter-spacing: ${ls};`,
  );
  classes.push(block(`.t-${cssName(name).slice(2)}`, [
    `font-family: var(--font-${cssName(s.fontFamily).slice(2)});`,
    `font-weight: ${WEIGHT[s.fontStyle] ?? 400};`,
    ...(s.fontStyle === 'Italic' ? ['font-style: italic;'] : []),
    `font-size: ${+s.fontSize.toFixed(2)}px;`,
    `line-height: ${lh};`,
    `letter-spacing: ${ls};`,
    ...(s.textCase === 'UPPER' ? ['text-transform: uppercase;'] : []),
  ]));
}

const css = [
  '/* Generated from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit by hand. */\n',
  '/* Primitives, spacing, effects, motion, fonts and shadows */\n',
  block(':root', [...lines.root, ...fontVars, ...shadows]),
  '/* Color: Light by default; Dark when chosen, or when the device prefers dark and the setting is Match system */\n',
  block(':root', lines.light),
  block(':root[data-theme="dark"]', lines.dark),
  `@media (prefers-color-scheme: dark) {\n${block(':root[data-theme="system"]', lines.dark, '  ')}}\n`,
  `/* Layout: Mobile values, then Desktop at ${DESKTOP_MIN} and wider */\n`,
  block(':root', lines.mobile),
  `@media (min-width: ${DESKTOP_MIN}) {\n${block(':root', lines.desktop, '  ')}}\n`,
  '/* Text styles: one class per Figma text style */\n',
  ...classes,
].join('\n');

// ---- Contrast check (WCAG 2.x relative luminance) ----
const prim = Object.fromEntries(Object.entries(C.Primitives.variables).map(([k, v]) => [k, v.values.Value]));
const resolve = (name, mode) => {
  const v = C.Color.variables[name];
  if (!v) throw new Error(`Unknown color token in contrast pairs: ${name}`);
  const val = v.values[mode];
  return val.alias ? prim[val.alias] : val;
};
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

if (process.argv.includes('--check')) {
  let failed = false;
  const current = existsSync(OUT) ? readFileSync(OUT, 'utf8') : '';
  if (current !== css) {
    console.error(`${OUT} is out of date with ${SRC}. Run "npm run tokens" and commit the result.`);
    failed = true;
  } else console.log('Tokens CSS matches tokens.json.');
  const { pairs } = JSON.parse(readFileSync(PAIRS, 'utf8'));
  for (const p of pairs) {
    for (const mode of ['Light', 'Dark']) {
      const r = ratio(resolve(p.fg, mode), resolve(p.bg, mode));
      if (r < p.min) { failed = true; console.error(`FAIL ${mode} ${r.toFixed(2)}:1, needs ${p.min}: ${p.fg} on ${p.bg} (${p.where})`); }
      else if (r < p.min + 0.1) console.log(`thin ${mode} ${r.toFixed(2)}:1, needs ${p.min}: ${p.fg} on ${p.bg} (${p.where})`);
    }
  }
  console.log(`Checked ${pairs.length} contrast pairings in Light and Dark.`);
  process.exit(failed ? 1 : 0);
} else {
  writeFileSync(OUT, css);
  console.log(`Wrote ${OUT}`);
}
