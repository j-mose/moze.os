import { test, expect } from '@playwright/test';

const THEMES = ['nvidia', 'mint', 'cyan'] as const;

for (const theme of THEMES) {
  test(`visual ${theme} desktop`, async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Escape');
    await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page).toHaveScreenshot(`home-${theme}-desktop.png`, {
      maxDiffPixelRatio: 0.05,
    });
  });
}
