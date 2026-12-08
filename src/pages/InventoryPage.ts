import { Page, Locator } from '@playwright/test';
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

  // ---- locators (used for web-first assertions) ----
  productItems(): Locator {
    return this.page.locator('.inventory_item');
  }

  titleLabel(): Locator {
    return this.byTestId('title');
  }

  cartLink(): Locator {
    return this.byTestId('shopping-cart-link');
  }

  cartBadge(): Locator {
    return this.byTestId('shopping-cart-badge');
  }

  primaryHeader(): Locator {
    return this.byTestId('primary-header');
  }

  productButton(productName: string): Locator {
    return this.productItems().filter({ hasText: productName }).locator('button');
  }

  // ---- per-item accessors ----
  async getProductDescriptions(): Promise<string[]> {
    return (await this.byTestId('inventory-item-desc').allTextContents()).map(t => t.trim());
  }

  async getProductPriceTexts(): Promise<string[]> {
    return (await this.byTestId('inventory-item-price').allTextContents()).map(t => t.trim());
  }

  async getProductButtonLabels(): Promise<string[]> {
    return (await this.productItems().locator('button').allTextContents()).map(t => t.trim());
  }

  async getProductImageCount(): Promise<number> {
    return this.productItems().locator('img').count();
  }

  async getBrokenImageCount(): Promise<number> {
    return this.productItems().locator('img').evaluateAll(
      imgs =>
        imgs.filter(img => {
          const image = img as HTMLImageElement;
          return !image.complete || image.naturalWidth === 0;
        }).length
    );
  }

  async isCartIconInTopRight(): Promise<boolean> {
    const header = await this.primaryHeader().boundingBox();
    const cart = await this.cartLink().boundingBox();
    if (!header || !cart) return false;
    const centerX = cart.x + cart.width / 2;
    const centerY = cart.y + cart.height / 2;
    return (
      centerX > header.x + header.width / 2 &&
      centerY >= header.y &&
      centerY <= header.y + header.height
    );
  }
}
