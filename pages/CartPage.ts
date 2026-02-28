import { expect, Locator, Page } from '@playwright/test';

export class CartPage {
  private readonly pageTitle: Locator;
  private readonly cartItems: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  async expectCartPageLoaded(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Your Cart');
  }

  async expectProductInCart(productName: string): Promise<void> {
    await expect(this.cartItem(productName)).toBeVisible();
  }

  async removeProduct(productName: string): Promise<void> {
    await this.cartItem(productName).locator('button').filter({ hasText: 'Remove' }).click();
  }

  async expectCartEmpty(): Promise<void> {
    await expect(this.cartItems).toHaveCount(0);
  }

  async goToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  private cartItem(productName: string): Locator {
    return this.cartItems.filter({ hasText: productName });
  }
}
