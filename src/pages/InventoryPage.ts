import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private slug(productName: string): string {
    return productName.toLowerCase().replace(/ /g, '-');
  }

  async addToCart(productName: string): Promise<void> {
    await this.byTestId(`add-to-cart-${this.slug(productName)}`).click();
  }

  async removeFromCart(productName: string): Promise<void> {
    await this.byTestId(`remove-${this.slug(productName)}`).click();
  }

  async sortBy(optionLabel: string): Promise<void> {
    await this.byTestId('product-sort-container').selectOption({ label: optionLabel });
  }

  async getProductNames(): Promise<string[]> {
    return (await this.byTestId('inventory-item-name').allTextContents()).map(t => t.trim());
  }

  async getProductPrices(): Promise<number[]> {
    const texts = await this.byTestId('inventory-item-price').allTextContents();
    return texts.map(t => parseFloat(t.replace('$', '')));
  }

  async getProductCount(): Promise<number> {
    return this.page.locator('.inventory_item').count();
  }
}
