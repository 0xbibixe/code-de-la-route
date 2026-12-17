#!/usr/bin/env node
/**
 * Generates the PWA icons (original art: indigo field, orange spark) into public/icons.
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

// Colours from src/styles/tokens.css (--color-sky-2, --color-sky, --color-accent, --color-accent-soft).
const SKY_2 = '#3e2fc0';
const SKY = '#2a2392';
const ACCENT = '#ff8a2b';
const ACCENT_SOFT = '#ffe7d1';

/** Four-point spark centred on (cx, cy) with outer radius r. */
function spark(cx, cy, r, fill) {
  const k = r * 0.16; // waist: how far the curves pull towards the centre
  return `<path fill="${fill}" d="M${cx} ${cy - r} C${cx + k} ${cy - k} ${cx + k} ${cy - k} ${cx + r} ${cy} C${cx + k} ${cy + k} ${cx + k} ${cy + k} ${cx} ${cy + r} C${cx - k} ${cy + k} ${cx - k} ${cy + k} ${cx - r} ${cy} C${cx - k} ${cy - k} ${cx - k} ${cy - k} ${cx} ${cy - r} Z"/>`;
}

/** @param {{ rounded: boolean, scale: number }} o */
function design({ rounded, scale }) {
  const c = 256;
  const s = (v) => Math.round(c + (v - c) * scale);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${SKY_2}"/>
      <stop offset="1" stop-color="${SKY}"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="${rounded ? 112 : 0}" fill="url(#bg)"/>
  ${spark(s(244), s(268), Math.round(150 * scale), ACCENT)}
  ${spark(s(364), s(144), Math.round(46 * scale), ACCENT_SOFT)}
  ${spark(s(150), s(390), Math.round(24 * scale), ACCENT_SOFT)}
</svg>
`;
}

const SOURCES = {
  any: FROM_SVG ? readFileSync(join(OUT, 'icon.svg'), 'utf8') : design({ rounded: true, scale: 1 }),
  // Maskable and Apple icons are full bleed (the platform applies its own mask/corners);
  // the spark is shrunk to stay inside the maskable safe zone.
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
