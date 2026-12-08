import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { config } from '../config/env';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(): Promise<void> {
    await this.page.goto(config.baseUrl);
  }

  async login(username: string, password: string): Promise<void> {
    await this.byTestId('username').fill(username);
    await this.byTestId('password').fill(password);
    await this.byTestId('login-button').click();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.byTestId('error').textContent())?.trim() ?? '';
  }

  loginButton() {
    return this.byTestId('login-button');
  }
}
