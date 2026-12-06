import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

test.describe('Toolshop - Cart scenarios', () => {
  test('Adding item', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    await expect(homePage.cartBadge).toBeHidden();

    await homePage.addItemToCart('Combination Pliers');
    await homePage.addItemToCart('Bolt Cutters');

    await expect(homePage.cartBadge).toHaveText('2');
  });

  test('Removing item', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goto();

    await homePage.addItemToCart('Combination Pliers');
    await homePage.addItemToCart('Pliers');
    await expect(homePage.cartBadge).toHaveText('2');

    await homePage.removeItemFromCart();

    await expect(homePage.cartBadge).toHaveText('1');
  });
});
