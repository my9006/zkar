import { test, expect } from '@playwright/test';

test('Authenticate', { tag: ['@smoke'] }, async ({ page }) => {
  await page.goto('https://online.echo.kariusdx.com/login');
  await page
    .locator('div')
    .filter({ hasText: /^Email or username$/ })
    .click();
  await page
    .getByRole('textbox', { name: 'Email or username' })
    .fill('kp.institution.user@kariusdx.com');
  await page
    .locator('div')
    .filter({ hasText: /^Password$/ })
    .click();
  await page.locator('[data-test="password"]').fill('Test@1234567!');

  await page.locator('[data-test="sign-in"]').click();
  await page.waitForLoadState('networkidle');
  expect(page.url()).toContain('https://online.echo.kariusdx.com/orders/new');
  await expect(page.locator('[data-test="signout-dropdown"]')).toBeVisible();
  await expect(page.locator('[data-test="signout-dropdown"]')).toContainText(
    'KP Institution User',
  );
  await page.locator('[data-test="signout-dropdown"]').click();
  await expect(page.getByRole('menu')).toContainText(
    'kp.institution.user@kariusdx.comSign Out',
  );

  //
});

test('Try to authenticate wrong password', async ({ page }) => {
  await page.goto('https://online.echo.kariusdx.com/login');
  await page
    .locator('div')
    .filter({ hasText: /^Email or username$/ })
    .click();
  await page
    .getByRole('textbox', { name: 'Email or username' })
    .fill('kp.institution.user@kariusdx.com');
  await page
    .locator('div')
    .filter({ hasText: /^Password$/ })
    .click();
  await page.locator('[data-test="password"]').fill('Invalid password');
  await page.locator('[data-test="sign-in"]').click();
  await expect(page.locator('#password-helper-text')).toContainText(
    'Incorrect username or password',
  );
});

// kp.institution.user@kariusdx.com
// Test@1234567!