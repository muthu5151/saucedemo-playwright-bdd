import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async getItemNames(): Promise<string[]> {
    return (await this.byTestId('inventory-item-name').allTextContents()).map(t => t.trim());
  }

  async removeItem(productName: string): Promise<void> {
    await this.byTestId(`remove-${productName.toLowerCase().replace(/ /g, '-')}`).click();
  }

  async checkout(): Promise<void> {
    await this.byTestId('checkout').click();
  }

  async continueShopping(): Promise<void> {
    await this.byTestId('continue-shopping').click();
  }
}
