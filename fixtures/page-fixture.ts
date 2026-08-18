import { Page } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

export type PageFixtures = {
  loginPage: LoginPage;
};

export class PageFixture {
  readonly loginPage: LoginPage;

  constructor(page: Page) {
    this.loginPage = new LoginPage(page);
  }
}
