import { test, expect } from '@playwright/test';

test('full home page flow', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Escape');

  await expect(page.getByText('DevOps engineer at Massed Compute.')).toBeVisible();
  await expect(page.getByText('Self-Healing VM Restore Pipeline')).toBeVisible();
  await expect(page.getByText('Slack Alert Pipeline')).toBeVisible();
  await expect(page.getByText('Database Reconciliation API')).toBeVisible();

  const switcher = page.getByRole('button', { name: /theme/i });
  await switcher.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'mint');
  await switcher.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'cyan');

  await page.keyboard.press('~');
  await expect(page.getByRole('dialog', { name: /MozeOS/i })).toBeVisible();
  await page.getByRole('textbox').fill('whoami');
  await page.getByRole('textbox').press('Enter');
  await expect(page.getByText(/john mosley/i)).toBeVisible();

  await page.keyboard.press('Escape');
  const trigger = page.getByRole('button', { name: /trigger restore failure/i });
  await trigger.scrollIntoViewIfNeeded();
  await trigger.click();
  await expect(page.getByText(/restore failed/i)).toBeVisible({ timeout: 5000 });
});
