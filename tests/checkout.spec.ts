import { test } from '../fixtures/testFixtures';
import { checkoutCustomer, products } from '../test-data/users';

test.describe('Checkout', () => {
  test('should complete checkout flow successfully', async ({ loggedInProductsPage, cartPage, checkoutPage }) => {
    await loggedInProductsPage.addProductToCart(products.backpack);
    await loggedInProductsPage.openCart();
    await cartPage.expectCartPageLoaded();
    await cartPage.expectProductInCart(products.backpack);
    await cartPage.goToCheckout();

    await checkoutPage.fillCustomerInformation(checkoutCustomer);
    await checkoutPage.expectCheckoutOverviewLoaded();
    await checkoutPage.finishCheckout();

    await checkoutPage.expectConfirmationMessage('Thank you for your order!');
  });

  test('should show checkout confirmation message after placing an order', async ({
    loggedInProductsPage,
    cartPage,
    checkoutPage
  }) => {
    await loggedInProductsPage.addProductToCart(products.bikeLight);
    await loggedInProductsPage.openCart();
    await cartPage.goToCheckout();

    await checkoutPage.fillCustomerInformation(checkoutCustomer);
    await checkoutPage.finishCheckout();

    await checkoutPage.expectConfirmationMessage('Thank you for your order!');
  });
});
