import { test as base } from '@playwright/test';
import { PageFixture } from './page-fixture';

type Fixtures = {
  loginPage: PageFixture['loginPage'];
  productsPage: PageFixture['productsPage'];
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const pageFixture = new PageFixture(page);
    await use(pageFixture.loginPage);
  },

  productsPage: async ({ page }, use) => {
    const pageFixture = new PageFixture(page);
    await use(pageFixture.productsPage);
  },
});

export { expect } from '@playwright/test';
