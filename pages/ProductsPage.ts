import { expect, Locator, Page } from '@playwright/test';

export class ProductsPage {
  private readonly page: Page;
  private readonly pageTitle: Locator;
  private readonly inventoryItems: Locator;
  private readonly cartLink: Locator;
  private readonly cartBadge: Locator;
  private readonly menuButton: Locator;
  private readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  async expectProductsPageLoaded(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Products');
    await expect(this.inventoryItems.first()).toBeVisible();
  }

  async expectProductListVisible(): Promise<void> {
    await expect(this.inventoryItems).toHaveCount(6);
  }

  async addProductToCart(productName: string): Promise<void> {
    await this.productCard(productName).locator('button').filter({ hasText: 'Add to cart' }).click();
  }

  async removeProductFromCart(productName: string): Promise<void> {
    await this.productCard(productName).locator('button').filter({ hasText: 'Remove' }).click();
  }

  async expectCartBadgeCount(count: number): Promise<void> {
    await expect(this.cartBadge).toHaveText(String(count));
  }

  async expectCartBadgeHidden(): Promise<void> {
    await expect(this.cartBadge).toBeHidden();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutLink.click();
  }

  private productCard(productName: string): Locator {
    return this.inventoryItems.filter({ has: this.page.getByText(productName, { exact: true }) });
  }
}
