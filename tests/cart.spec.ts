import { test } from '../fixtures/testFixtures';
import { products } from '../test-data/users';

test.describe('Cart', () => {
  test('should add a product to the cart', async ({ loggedInProductsPage, cartPage }) => {
    await loggedInProductsPage.addProductToCart(products.backpack);
    await loggedInProductsPage.expectCartBadgeCount(1);
    await loggedInProductsPage.openCart();

    await cartPage.expectCartPageLoaded();
    await cartPage.expectProductInCart(products.backpack);
  });

  test('should remove a product from the cart', async ({ loggedInProductsPage, cartPage }) => {
    await loggedInProductsPage.addProductToCart(products.backpack);
    await loggedInProductsPage.openCart();
    await cartPage.expectCartPageLoaded();

    await cartPage.removeProduct(products.backpack);

    await cartPage.expectCartEmpty();
  });
});
