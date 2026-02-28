import { expect, Locator, Page } from '@playwright/test';

type CustomerInformation = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export class CheckoutPage {
  private readonly pageTitle: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;
  private readonly confirmationMessage: Locator;
  private readonly itemTotal: Locator;

  constructor(page: Page) {
    this.pageTitle = page.locator('[data-test="title"]');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.confirmationMessage = page.locator('[data-test="complete-header"]');
    this.itemTotal = page.locator('[data-test="subtotal-label"]');
  }

  async fillCustomerInformation(customer: CustomerInformation): Promise<void> {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);
    await this.continueButton.click();
  }

  async expectCheckoutOverviewLoaded(): Promise<void> {
    await expect(this.pageTitle).toHaveText('Checkout: Overview');
    await expect(this.itemTotal).toBeVisible();
  }

  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }

  async expectConfirmationMessage(message: string): Promise<void> {
    await expect(this.confirmationMessage).toHaveText(message);
  }
}
