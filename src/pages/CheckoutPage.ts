import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  // Step one: your information
  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    if (firstName) await this.byTestId('firstName').fill(firstName);
    if (lastName) await this.byTestId('lastName').fill(lastName);
    if (postalCode) await this.byTestId('postalCode').fill(postalCode);
  }

  async continue(): Promise<void> {
    await this.byTestId('continue').click();
  }

  async getErrorMessage(): Promise<string> {
    return (await this.byTestId('error').textContent())?.trim() ?? '';
  }

  // Step two: overview
  async getOverviewItemNames(): Promise<string[]> {
    return (await this.byTestId('inventory-item-name').allTextContents()).map(t => t.trim());
  }

  async getOverviewItemPrices(): Promise<number[]> {
    const texts = await this.byTestId('inventory-item-price').allTextContents();
    return texts.map(t => parseFloat(t.replace('$', '')));
  }

  private async amount(testId: string): Promise<number> {
    const text = (await this.byTestId(testId).textContent()) ?? '';
    return parseFloat(text.substring(text.indexOf('$') + 1));
  }

  getSubtotal() { return this.amount('subtotal-label'); }
  getTax() { return this.amount('tax-label'); }
  getTotal() { return this.amount('total-label'); }

  async finish(): Promise<void> {
    await this.byTestId('finish').click();
  }

  // Complete page
  async getConfirmationHeader(): Promise<string> {
    return (await this.byTestId('complete-header').textContent())?.trim() ?? '';
  }

  async backToProducts(): Promise<void> {
    await this.byTestId('back-to-products').click();
  }
}
