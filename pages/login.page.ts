import { BasePage } from './base.page';

export class LoginPage extends BasePage {

  private usernameInput = this.page.getByPlaceholder('Username');

  private passwordInput = this.page.getByPlaceholder('Password');

  private loginButton = this.page.getByRole('button', {
    name: 'Login'
  });

  async open() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
