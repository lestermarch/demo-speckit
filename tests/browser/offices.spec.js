import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('search and open a stable office detail without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Find fictional biscuit offices',
  );
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Town or city')).toBeFocused();
  await page.keyboard.type('Leeds');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Fictional offices in Leeds' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Almond Street Office' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Cocoa Tin Office' })).toBeVisible();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Almond Street Office' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Almond Street Office' })).toBeVisible();
  await expect(page.getByText('1 Sample Street, Leeds')).toBeVisible();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Search another town or city' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await page.keyboard.type('Bristol');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Fictional offices in Bristol' })).toBeVisible();

  await context.close();
});

test('start page has no automated axe violations @a11y', async ({ page }) => {
  await page.goto('/');
  const results = await new AxeBuilder({ page }).analyze();

  expect(results.violations).toEqual([]);
});

test('results page has no automated axe violations @a11y', async ({ page }) => {
  await page.goto('/offices?town=Leeds');
  const results = await new AxeBuilder({ page }).analyze();

  expect(results.violations).toEqual([]);
});

test('office details page has no automated axe violations @a11y', async ({ page }) => {
  await page.goto('/offices/almond-street-office');
  const results = await new AxeBuilder({ page }).analyze();

  expect(results.violations).toEqual([]);
});
