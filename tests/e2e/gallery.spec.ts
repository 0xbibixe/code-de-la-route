import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { collectErrors, hashUrl, skipWelcome } from './helpers';

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

for (const scheme of ['light', 'dark'] as const) {
  test(`gallery at 390x844 (${scheme}): axe, lazy media, playable demo`, async ({ page }) => {
    test.setTimeout(120_000);
    const errors = collectErrors(page);
    const media: string[] = [];
    page.on('request', (r) => {
      if (/\/clips\/.*\.mp4/.test(r.url())) media.push(r.url());
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await skipWelcome(page);
    await page.goto(hashUrl('/galerie'));
    await expect(page.getByRole('heading', { level: 1, name: 'Galerie des exercices' })).toBeVisible();
    await page.waitForLoadState('networkidle');

    // The six chapters, then everything in them rendered at least once.
    for (const name of [/types d’exercices/, /Scènes animées/, /Clips du conducteur/, /^Panneaux/, /Planche/, /récompense/]) {
      await expect(page.getByRole('heading', { level: 2, name })).toBeAttached();
    }

    // A demo question is playable down to the verdict banner.
    await page.getByRole('button', { name: 'Vrai ou faux' }).click();
    const demo = page.getByTestId('gallery-demo');
    await demo.getByRole('radio').first().click();
    await demo.getByRole('button', { name: 'Vérifier' }).click();
    await expect(demo.getByTestId('feedback-bar')).toHaveAttribute('data-state', /correct|wrong/);

    // Sign filter.
    await page.getByRole('button', { name: /^M · Panonceaux/ }).click();
    await expect(page.getByRole('list', { name: 'Panneaux' }).getByRole('listitem').first()).toContainText('M');

    const found = (await new AxeBuilder({ page }).withTags(TAGS).analyze()).violations.map(
      (v) => `${v.id} (${v.impact}): ${v.nodes.length} node(s), e.g. ${v.nodes[0]?.target.join(' ')}`,
    );
    expect(found).toEqual([]);

    // No clip file was requested just by visiting the page (13 MB of video stay untouched).
    expect(media).toEqual([]);
    expect(errors).toEqual([]);
  });
}
