import { test } from '../fixtures/testFixtures';

test.describe('Products', () => {
  test('should display the product list after login', async ({ loggedInProductsPage }) => {
    await loggedInProductsPage.expectProductListVisible();
  });
});
