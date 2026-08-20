import { Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { ProductsPage } from '../pages/products.page';

export type PageFixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
};

export class PageFixture {
  readonly loginPage: LoginPage;
  readonly productsPage: ProductsPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
    this.productsPage = new ProductsPage(page);
  }
}
