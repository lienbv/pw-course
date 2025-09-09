import { test, expect } from '@playwright/test';

test.describe('Material Playwright VN', () => {
  test('has title', async ({ page }) => {
    await test.step('Navigate to https://material.playwrightvn.com/', async () => {
      await page.goto('https://material.playwrightvn.com/');
    });
    await test.step('Check that the title contains "Tài liệu học automation test"', async () => {
      await expect(page).toHaveTitle(/Tài liệu học automation test/);
    });
  })

  test('get started link', async ({ page }) => {
    await test.step('Navigate to https://material.playwrightvn.com/', async () => {
      await page.goto('https://material.playwrightvn.com/');
    });

    await test.step('Click the link containing "Bài học 1: Register Page"', async () => {
      await page.getByRole('link', { name: /Bài học 1: Register Page/ }).click();
    });

    await test.step('Check the page has a heading with the content "User Registration"', async () => {
      await expect(page.getByRole('heading', { name: 'User Registration' })).toBeVisible();
    });
  });
});
