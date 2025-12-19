import { test, expect } from '@playwright/test';



test('Authenticate', {tag:["@smoke"]},async ({ page }) => {
  await page.goto('https://online.echo.kariusdx.com/login');
  await page.locator('div').filter({ hasText: /^Email or username$/ }).click();
  await page.getByRole('textbox', { name: 'Email or username' }).fill('kp.institution.user@kariusdx.com');
  await page.locator('div').filter({ hasText: /^Password$/ }).click();
  await page.locator('[data-test="password"]').fill('Test@1234567!');
  await page.locator('[data-test="sign-in"]').click();
});

test('Try to authenticate wrong password', {tag:["@smoke"]},async ({ page }) => {
  await page.goto('https://online.echo.kariusdx.com/login');
  await page.locator('div').filter({ hasText: /^Email or username$/ }).click();
  await page.getByRole('textbox', { name: 'Email or username' }).fill('kp.institution.user@kariusdx.com');
  await page.locator('div').filter({ hasText: /^Password$/ }).click();
  await page.locator('[data-test="password"]').fill('Invalid password');
  await page.locator('[data-test="sign-in"]').click();
});


// kp.institution.user@kariusdx.com
// Test@1234567!