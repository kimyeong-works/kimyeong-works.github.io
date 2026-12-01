const { test, expect } = require('@playwright/test');

const productionUrl = 'https://kimyeong-works.github.io/';

test('Chromium opens the deployed portfolio', async ({ page }) => {
  const response = await page.goto(productionUrl, { waitUntil: 'networkidle' });

  expect(response, 'navigation should return a response').not.toBeNull();
  expect(response.status(), 'production URL should return HTTP 200').toBe(200);
  await expect(page).toHaveTitle(/KIM YEONG/i);
  await expect(page.locator('body')).toContainText('Brand Beacon');
  await expect(page.locator('body')).toContainText('말랑말랑');
});
