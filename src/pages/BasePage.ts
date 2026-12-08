import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  protected byTestId(id: string): Locator {
    return this.page.locator(`[data-test="${id}"]`);
  }

  async getTitle(): Promise<string> {
    return (await this.byTestId('title').textContent())?.trim() ?? '';
  }

  async getCartBadgeCount(): Promise<string> {
    const badge = this.byTestId('shopping-cart-badge');
    return (await badge.count()) === 0 ? '0' : ((await badge.textContent()) ?? '0').trim();
  }

  async openCart(): Promise<void> {
    await this.byTestId('shopping-cart-link').click();
  }

  async logout(): Promise<void> {
    await this.page.locator('#react-burger-menu-btn').click();
    await this.byTestId('logout-sidebar-link').click();
  }
}
