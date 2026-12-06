import fs from 'fs';
import path from 'path';
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type LoginCase = {
  name: string;
  email: string;
  password: string;
  expectedResult: 'success' | 'failure';
};

const jsonPath = path.join(__dirname, '..', 'test-data', 'login.json');
const loginCases: LoginCase[] = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

for (const record of loginCases) {
  test(`JSON login: ${record.name}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(record.email, record.password);

    if (record.expectedResult === 'success') {
      await expect(page).toHaveURL(/\/account/, { timeout: 15000 });
    } else {
      await expect(page.getByText(/Invalid email or password/i)).toBeVisible({ timeout: 15000 });
    }
  });
}