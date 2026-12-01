import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('keyboard users can correct a blank search without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  await page.goto('/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Town or city')).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  const summary = page.locator('.govuk-error-summary');
  await expect(summary).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Enter a town or city.' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByLabel('Town or city')).toBeFocused();
  await page.keyboard.type('Cardiff');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Fictional offices in Cardiff' })).toBeVisible();

  await context.close();
});

test('validation page has no automated axe violations @a11y', async ({ page }) => {
  await page.goto('/offices?town=');
  const results = await new AxeBuilder({ page }).analyze();

  expect(results.violations).toEqual([]);
});
