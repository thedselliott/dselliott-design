// Builds the raster icons from public/favicon.svg (Don's "D" logo, from src/components/Logo.astro):
// favicon.ico (32px, Light colors) and apple-touch-icon.png (180px on cream, since iOS fills transparency with black).
// Run after changing the logo: node scripts/favicons.mjs
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';
const svg = readFileSync('public/favicon.svg', 'utf8').replace(/@media[^}]*\}[^}]*\}\}/, ''); // Light colors only
const png32 = await sharp(Buffer.from(svg), { density: 300 }).resize(32, 32).png().toBuffer();
// ICO container holding one PNG image.
const head = Buffer.alloc(22); head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4);
head.writeUInt8(32, 6); head.writeUInt8(32, 7); head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
head.writeUInt32LE(png32.length, 14); head.writeUInt32LE(22, 18);
writeFileSync('public/favicon.ico', Buffer.concat([head, png32]));
const mark = await sharp(Buffer.from(svg), { density: 600 }).resize(132, 132).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#F9F8F3' } }).composite([{ input: mark, left: 24, top: 24 }]).png().toFile('public/apple-touch-icon.png');
console.log('favicon.ico', png32.length + 22, 'bytes; apple-touch-icon.png written');
