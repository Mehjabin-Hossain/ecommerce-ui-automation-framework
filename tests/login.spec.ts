import { test, expect } from '../fixtures/testFixtures';
import { users } from '../test-data/users';
import { expectPageUrlToContain } from '../utils/helpers';

test.describe('Login', () => {
  test('should login successfully with a valid user', async ({ loginPage, productsPage, page }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);

    await productsPage.expectProductsPageLoaded();
    await expectPageUrlToContain(page, '/inventory.html');
  });

  test('should show an error message for an invalid user', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(users.invalid.username, users.invalid.password);

    await loginPage.expectErrorMessage('Username and password do not match');
    await expect(page).toHaveURL('/');
  });

  test('should logout successfully', async ({ loggedInProductsPage, loginPage, page }) => {
    await loggedInProductsPage.logout();

    await loginPage.expectLoginPageLoaded();
    await expect(page).toHaveURL('/');
  });
});
