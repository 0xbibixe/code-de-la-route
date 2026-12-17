import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import react from '@vitejs/plugin-react';
import { describe, expect, it } from 'vitest';

/**
 * Build-time CSP check. index.html carries a restrictive Content-Security-Policy <meta>; inline
 * scripts are allowed only by hash, so any edit to the theme script (or a new inline script) must
 * update the policy. This test recomputes the hashes and fails until the meta matches.
 */
const html = readFileSync(join(process.cwd(), 'index.html'), 'utf8');

const sha256 = (text: string): string => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`;

const policy = (): Map<string, string[]> => {
  const meta = /<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i.exec(html);
  if (!meta) throw new Error('CSP <meta> absente de index.html');
  return new Map(
    meta[1]!
      .split(';')
      .map((d) => d.trim().split(/\s+/))
      .filter((parts) => parts[0])
      .map(([name, ...values]) => [name!, values]),
  );
};

/** Inline <script> bodies (no src attribute), exactly as the browser hashes them. */
const inlineScripts = (): string[] =>
  [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]!);

describe('Content-Security-Policy', () => {
  it('is restrictive: self by default, no plugins, connections only to self', () => {
    const p = policy();
    expect(p.get('default-src')).toEqual(["'self'"]);
    expect(p.get('connect-src')).toEqual(["'self'"]);
    expect(p.get('object-src')).toEqual(["'none'"]);
    expect(p.get('base-uri')).toEqual(["'self'"]);
    expect(p.get('script-src')).not.toContain("'unsafe-inline'");
    expect(p.get('script-src')).not.toContain("'unsafe-eval'");
  });

  it('allows every inline script of index.html by its sha256 (and nothing else inline)', () => {
    const scripts = inlineScripts();
    expect(scripts.length).toBeGreaterThan(0);
    const allowed = policy().get('script-src') ?? [];
    for (const body of scripts) expect(allowed, 'mettre à jour le hash CSP du script inline').toContain(sha256(body));
  });

  it('the inline theme script uses LF line endings, so its hash is the same on every checkout', () => {
    for (const body of inlineScripts()) expect(body.includes('\r')).toBe(false);
  });

  it('also allows the React Fast Refresh dev preamble, so `npm run dev` keeps working', () => {
    const preamble = (react as unknown as { preambleCode: string }).preambleCode.replace('__BASE__', '/');
    expect(policy().get('script-src')).toContain(sha256(preamble));
  });
});

describe('zod under the CSP', () => {
  it('runs jitless, so it never probes `new Function` (a script-src eval violation)', async () => {
    const { z } = await import('zod');
    await import('../../src/content/schema');
    await import('../../src/store/migrate');
    expect(z.config().jitless).toBe(true);
  });
});
