import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When(
  'I enter checkout information {string}, {string} and {string}',
  async function (this: CustomWorld, first: string, last: string, zip: string) {
    await this.checkoutPage.fillInformation(first, last, zip);
    await this.checkoutPage.continue();
  }
);

When('I finish the order', async function (this: CustomWorld) {
  await this.checkoutPage.finish();
});

When('I go back to the Products page', async function (this: CustomWorld) {
  await this.checkoutPage.backToProducts();
});

Then('I should see the checkout error {string}', async function (this: CustomWorld, message: string) {
  expect(await this.checkoutPage.getErrorMessage()).toContain(message);
});

Then('the order overview should list the selected products', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/checkout-step-two\.html/);
  const names = await this.checkoutPage.getOverviewItemNames();
  expect(names.sort()).toEqual([...this.selectedProducts].sort());
});

Then('the item total should equal the sum of the product prices', async function (this: CustomWorld) {
  const prices = await this.checkoutPage.getOverviewItemPrices();
  const expected = Number(prices.reduce((a, b) => a + b, 0).toFixed(2));
  expect(await this.checkoutPage.getSubtotal()).toBeCloseTo(expected, 2);
});

Then('the grand total should equal item total plus tax', async function (this: CustomWorld) {
  const subtotal = await this.checkoutPage.getSubtotal();
  const tax = await this.checkoutPage.getTax();
  expect(await this.checkoutPage.getTotal()).toBeCloseTo(subtotal + tax, 2);
});

Then('I should see the order confirmation {string}', async function (this: CustomWorld, message: string) {
  await expect(this.page).toHaveURL(/checkout-complete\.html/);
  expect(await this.checkoutPage.getConfirmationHeader()).toBe(message);
});

Then('the cart should be empty', async function (this: CustomWorld) {
  expect(await this.checkoutPage.getCartBadgeCount()).toBe('0');
});
