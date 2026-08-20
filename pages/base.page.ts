import { Page } from '@playwright/test';
import { NavigationComponent } from '../components/navigation.component';

export class BasePage {

  protected navigation: NavigationComponent;

  constructor(protected page: Page) {
    this.navigation = new NavigationComponent(page);
  }

}
