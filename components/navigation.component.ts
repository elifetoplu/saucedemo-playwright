import { Page } from '@playwright/test';

export class NavigationComponent {
  constructor(private page: Page) {}

  private menuButton = this.page.getByRole('button', {
    name: 'Open Menu'
  });

  private logoutLink = this.page.getByTestId(
    'logout-sidebar-link'
  );

  async openMenu() {
    await this.menuButton.click();
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }
}
