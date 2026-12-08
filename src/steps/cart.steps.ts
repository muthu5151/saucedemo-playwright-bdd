import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('I open the shopping cart', async function (this: CustomWorld) {
  await this.inventoryPage.openCart();
  await expect(this.page).toHaveURL(/cart\.html/);
});

When('I remove {string} from the cart page', async function (this: CustomWorld, product: string) {
  await this.cartPage.removeItem(product);
  this.selectedProducts = this.selectedProducts.filter(p => p !== product);
});

When('I proceed to checkout', async function (this: CustomWorld) {
  await this.cartPage.checkout();
  await expect(this.page).toHaveURL(/checkout-step-one\.html/);
});

Then('the cart should contain the selected products', async function (this: CustomWorld) {
  const names = await this.cartPage.getItemNames();
  expect(names.sort()).toEqual([...this.selectedProducts].sort());
});

Then('the cart should contain {int} item(s)', async function (this: CustomWorld, count: number) {
  expect(await this.cartPage.getItemNames()).toHaveLength(count);
});
