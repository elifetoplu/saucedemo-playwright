import { expect } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductsPage extends BasePage {

  private productsTitle = this.page.getByText('Products');

  private sauceLabsOnesie = this.page.locator(
    '[data-test="add-to-cart-sauce-labs-onesie"]'
  );

  async verifyProductsPage() {
    await expect(this.page).toHaveURL('/inventory.html');
    await expect(this.productsTitle).toBeVisible();
  }

  async addSauceLabsOnesieToCart() {
    await this.sauceLabsOnesie.click();
  }

  async logout() {
    await this.navigation.logout();
  }
}
