import fs from 'fs';
import path from 'path';
import { test, expect } from '../fixtures';
import { LoginPage } from '../pages/LoginPage';

// Task 1: Logged-in fixture test
test('Task 1 - account page opens with loggedInPage fixture', async ({ loggedInPage }) => {
  await expect(loggedInPage).toHaveURL(/\/account/);
  await expect(loggedInPage.locator('[data-test="page-title"]')).toBeVisible();
});

// Task 2: All Playwright hooks
test.describe('catalog hooks', () => {
  test.beforeAll(() => {
    console.log(`Catalog suite started at: ${new Date().toISOString()}`);
  });

  test.beforeEach(async ({ page }) => {
    await page.goto('https://practicesoftwaretesting.com/');
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshot = await page.screenshot();
      await testInfo.attach('failure-screenshot', {
        body: screenshot,
        contentType: 'image/png',
      });
    }
  });

  test.afterAll(() => {
    console.log(`Catalog suite finished at: ${new Date().toISOString()}`);
  });

  test('Task 2 - confirms catalog page loaded', async ({ page }) => {
    await expect(page.locator('[data-test^="product-"]').first()).toBeVisible();
  });
});

// Task 3: Data-driven login tests from CSV
const csvPath = path.join(__dirname, '..', 'test-data', 'login-cases.csv');
const csvLines = fs.readFileSync(csvPath, 'utf-8').trim().split(/\r?\n/);
const headers = csvLines[0].split(',');

const records = csvLines.slice(1).map((line: string) => {
  const values = line.split(',');
  return Object.fromEntries(
    headers.map((header: string, i: number) => [header.trim(), values[i].trim()])
  );
});

for (const record of records) {
  test(`Task 3 - CSV login: ${record.name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(record.email, record.password);

    if (record.expectedResult === 'success') {
      await expect(page).toHaveURL(/\/account/);
    } else {
      await expect(page.getByText(/Invalid email or password/i)).toBeVisible();
    }
  });
}