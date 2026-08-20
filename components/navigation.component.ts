import { Locator, Page } from '@playwright/test';

export class NavigationComponent {

  private menuButton: Locator;
  private logoutLink: Locator;

  constructor(private page: Page) {
    this.menuButton = this.page.getByRole('button', {
      name: 'Open Menu'
    });

    this.logoutLink = this.page.getByTestId(
      'logout-sidebar-link'
    );
  }

  async openMenu() {
    await this.menuButton.click();
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }
}
