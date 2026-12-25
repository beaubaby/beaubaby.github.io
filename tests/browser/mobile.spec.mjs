// Criteria that need a real browser at 390 x 844. Run after `npm test`, which builds both sites.
import { expect, test } from '@playwright/test';
import { BASE } from '../../site.config.mjs';
import { loadSite } from '../site.mjs';

const REAL = 'http://localhost:4321';
const FIX = 'http://localhost:4322';
const real = loadSite('dist', BASE);
const fix = loadSite('dist-fixture', '/base-check');

test('1 Home shows the name, View CV and Contact without scrolling', async ({ page }) => {
  await page.goto(`${FIX}/base-check/`);
  await page.evaluate(() => document.fonts.ready);
  const main = page.locator('main');
  for (const el of [main.getByRole('heading', { level: 1 }), main.getByRole('link', { name: 'View CV' }), main.getByRole('link', { name: 'Contact' })]) {
    await expect(el).toBeInViewport({ ratio: 1 });
  }
});

test('2 View CV answers with status 200', async ({ page, request }) => {
  await page.goto(`${FIX}/base-check/`);
  const href = await page.getByRole('link', { name: 'View CV' }).getAttribute('href');
  expect((await request.get(FIX + href)).status()).toBe(200);
});

test('a first visit shows Figtree', async ({ page }) => {
  await page.goto(`${REAL}${BASE}/research/`);
  await page.evaluate(() => document.fonts.ready);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');
  const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: 'h1' });
  const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
  expect(fonts.map((f) => f.familyName).join()).toContain('Figtree');
});

for (const [origin, site] of [[REAL, real], [FIX, fix]]) {
  for (const { url } of site.pages) {
    test(`12 no sideways scroll on ${origin}${url}`, async ({ page }) => {
      await page.goto(origin + url);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    });
  }
}
