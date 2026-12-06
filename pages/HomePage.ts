import { type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly productLinks: Locator;
  readonly visiblePrices: Locator;
  readonly addToCartButton: Locator;
  readonly removeItemButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartBadge = page.locator('[data-test="cart-quantity"]');
    this.sortDropdown = page.locator('[data-test="sort"]');
    this.productLinks = page.locator('[data-test^="product-"]');
    this.visiblePrices = page.locator('[data-test="product-price"]:visible');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
    this.removeItemButton = page.locator('a.btn-danger, button.btn-danger, [data-test="remove-item"]').first();
  }

  async goto(): Promise<void> {
    await this.page.goto('https://practicesoftwaretesting.com/');
  }

  async addItemToCart(itemName: string): Promise<void> {
    await this.page.locator('[data-test="product-name"]').getByText(itemName, { exact: true }).click();
    await this.addToCartButton.click();
    await this.page.waitForTimeout(500);
    await this.goto();
  }

  async removeItemFromCart(): Promise<void> {
    await this.cartBadge.click();
    await this.removeItemButton.waitFor({ state: 'visible' });
    await this.removeItemButton.click();
    await this.page.waitForTimeout(1000);
  }
}