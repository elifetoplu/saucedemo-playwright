import { test, expect } from '../fixtures/fixture';
// import dotenv from 'dotenv';

// dotenv.config();

test.describe('SauceDemo Login', () => {

  test('User can login with valid credentials', async ({ loginPage, page }) => {

    await test.step('Open login page', async () => {
      await loginPage.open();
    });

    await test.step('Enter valid credentials', async () => {
      await loginPage.login(
        process.env.SAUCE_USERNAME!,
        process.env.SAUCE_PASSWORD!
      );
    });

    await test.step('Verify Products page is displayed', async () => {
      await expect(page).toHaveURL('/inventory.html');
      await expect(page.getByText('Products')).toBeVisible();
    });

  });

});
