import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await page.getByRole('link', { name: 'System requirements', exact: true }).click();
  await page.getByRole('link', { name: 'Next Writing tests »' }).click();
  await page.getByRole('main').getByRole('link', { name: 'Assertions', exact: true }).click();
  await page.getByRole('cell', { name: 'expect(locator).toBeChecked()' }).click();
  await page.getByRole('link', { name: 'toBeHidden', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'LcatorAssertions' })).toBeVisible();
  await page.getByText('The LocatorAssertions class').click();
  await expect(page.getByRole('article')).toMatchAriaSnapshot(`- text: "/Added in: v1\\\\.\\\\d+/"`);
});