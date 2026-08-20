import { test } from '../fixtures/fixture';

test.describe('SauceDemo Products', () => {

  test('User can view the Products page', async ({
    loginPage,
    productsPage
  }) => {

    await test.step('Login with valid credentials', async () => {
      await loginPage.open();

      await loginPage.login(
        process.env.SAUCE_USERNAME!,
        process.env.SAUCE_PASSWORD!
      );
    });

    await test.step('Verify Products page is displayed', async () => {
      await productsPage.verifyProductsPage();
    });

  });

});
