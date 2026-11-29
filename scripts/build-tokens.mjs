// Generates src/styles/tokens.css from tokens/tokens.json.
// `node scripts/build-tokens.mjs --check` fails if the committed CSS is out of date.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const SRC = 'tokens/tokens.json';
const OUT = 'src/styles/tokens.css';
const tokens = JSON.parse(readFileSync(SRC, 'utf8'));

const cssName = (path) => '--' + path.replace(/[/ ]+/g, '-').toLowerCase();
const block = (selector, vars) =>
  `${selector} {\n${Object.entries(vars).map(([k, v]) => `  ${cssName(k)}: ${v};`).join('\n')}\n}\n`;

const { light = {}, dark = {} } = tokens.color ?? {};
const css = [
  '/* Generated from tokens/tokens.json by scripts/build-tokens.mjs. Do not edit by hand. */\n',
  block(':root', light),
  // Dark applies when the visitor picks Dark, or picks Match system on a device set to dark.
  block(':root[data-theme="dark"]', dark),
  `@media (prefers-color-scheme: dark) {\n${block(':root[data-theme="system"]', dark).trimEnd().replace(/^/gm, '  ')}\n}\n`,
].join('\n');

if (process.argv.includes('--check')) {
  const current = existsSync(OUT) ? readFileSync(OUT, 'utf8') : '';
  if (current !== css) {
    console.error(`${OUT} is out of date with ${SRC}. Run "npm run tokens" and commit the result.`);
    process.exit(1);
  }
  console.log('Tokens CSS matches tokens.json.');
} else {
  writeFileSync(OUT, css);
  console.log(`Wrote ${OUT}`);
}
