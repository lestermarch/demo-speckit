import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('no-results page can repeat search without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  await page.goto('/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.type('Inverness');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'No fictional offices found in Inverness' })).toBeVisible();
  await expect(page.getByText(/There are no matching fictional office entries/)).toBeVisible();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.type('Leeds');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Fictional offices in Leeds' })).toBeVisible();

  await context.close();
});

test('no-results page has no automated axe violations @a11y', async ({ page }) => {
  await page.goto('/offices?town=Inverness');
  const results = await new AxeBuilder({ page }).analyze();

  expect(results.violations).toEqual([]);
});
