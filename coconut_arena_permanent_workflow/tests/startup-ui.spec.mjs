import { test, expect } from '@playwright/test';

test('pre-game overlays and diagnostic export panel remain hidden at startup', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.goto('/arena-current.html', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/Coconut Arena/i);

  // These checks guard the reported startup regressions; they are not ability tests.
  const hiddenAtStartup = ['#postGameReportPanel', '#triggerModal', '#arenaCenterAnnouncement', '#toast'];
  for (const selector of hiddenAtStartup) {
    const node = page.locator(selector);
    if (await node.count()) await expect(node.first()).toBeHidden();
  }
  await expect(page.locator('.arena-challenge-overlay:visible')).toHaveCount(0);
  expect(pageErrors, 'JavaScript errors during startup').toEqual([]);
});
