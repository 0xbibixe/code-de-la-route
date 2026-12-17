#!/usr/bin/env node
/**
 * Generates the PWA icons (original art: green field, little white car) into public/icons.
 *
 *   node scripts/make-icons.mjs
 *
 * Replaceable: drop final artwork as public/icons/icon.svg and public/icons/icon-maskable.svg
 * (512x512 viewBox, maskable content inside the central 80 % circle) and run with --from-svg
 * to rasterise those files instead of the built-in design. PNG output names stay the same, so
 * the manifest and index.html need no change.
 *
 * Rasteriser: sharp when installed, otherwise Playwright's Chromium (a dev dependency).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'icons');
const FROM_SVG = process.argv.includes('--from-svg');

// Colours from src/styles/tokens.css (--color-primary and its edge, gold, ink).
const GREEN_TOP = '#6bd91a';
const GREEN = '#58cc02';
const GOLD = '#ffc800';
const INK = '#3c3c3c';
const GLASS = '#ddf4ff';

/** @param {{ rounded: boolean, scale: number }} o */
function design({ rounded, scale }) {
  const t = `translate(${Math.round(256 - 256 * scale)} ${Math.round(256 - 256 * scale)}) scale(${scale})`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${GREEN_TOP}"/>
      <stop offset="1" stop-color="${GREEN}"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="${rounded ? 112 : 0}" fill="url(#bg)"/>
  <g transform="${t}">
    <rect x="146" y="352" width="56" height="44" rx="14" fill="${INK}"/>
    <rect x="310" y="352" width="56" height="44" rx="14" fill="${INK}"/>
    <path d="M168 252L204 150Q209 138 224 138H288Q303 138 308 150L344 252Z" fill="#ffffff"/>
    <path d="M190 246L220 164H292L322 246Z" fill="${GLASS}"/>
    <rect x="112" y="252" width="288" height="128" rx="48" fill="#cfcfcf"/>
    <rect x="112" y="244" width="288" height="128" rx="48" fill="#ffffff"/>
    <circle cx="164" cy="300" r="20" fill="${GOLD}"/>
    <circle cx="348" cy="300" r="20" fill="${GOLD}"/>
    <ellipse cx="234" cy="208" rx="11" ry="15" fill="${INK}"/>
    <ellipse cx="278" cy="208" rx="11" ry="15" fill="${INK}"/>
    <path d="M222 318Q256 346 290 318" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
  </g>
</svg>
`;
}

const SOURCES = {
  any: FROM_SVG ? readFileSync(join(OUT, 'icon.svg'), 'utf8') : design({ rounded: true, scale: 1 }),
  // Maskable and Apple icons are full bleed (the platform applies its own mask/corners);
  // the car is shrunk to stay inside the maskable safe zone.
  maskable: FROM_SVG ? readFileSync(join(OUT, 'icon-maskable.svg'), 'utf8') : design({ rounded: false, scale: 0.78 }),
};

const TARGETS = [
  { file: 'icon-192.png', size: 192, src: 'any' },
  { file: 'icon-512.png', size: 512, src: 'any' },
  { file: 'icon-maskable-512.png', size: 512, src: 'maskable' },
  { file: 'apple-touch-icon.png', size: 180, src: 'maskable' },
  { file: 'favicon-32.png', size: 32, src: 'any' },
];

async function withSharp() {
  try {
    const { default: sharp } = await import('sharp');
    return async (svg, size) => sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
  } catch {
    return null;
  }
}

async function withChromium() {
  const { chromium } = await import('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const render = async (svg, size) => {
    await page.setViewportSize({ width: size, height: size });
    const sized = svg.replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
    await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent">${sized}</body></html>`);
    return page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  };
  return { render, close: () => browser.close() };
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  if (!FROM_SVG) {
    writeFileSync(join(OUT, 'icon.svg'), SOURCES.any);
    writeFileSync(join(OUT, 'icon-maskable.svg'), SOURCES.maskable);
  } else if (!existsSync(join(OUT, 'icon.svg'))) {
    throw new Error('public/icons/icon.svg introuvable');
  }
  const sharpRender = await withSharp();
  const chromium = sharpRender ? null : await withChromium();
  const render = sharpRender ?? chromium.render;
  try {
    for (const t of TARGETS) {
      writeFileSync(join(OUT, t.file), await render(SOURCES[t.src], t.size));
      console.log(`public/icons/${t.file} (${t.size}x${t.size}, ${sharpRender ? 'sharp' : 'chromium'})`);
    }
  } finally {
    await chromium?.close();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
