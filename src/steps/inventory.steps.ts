import { When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';

When('I add the following products to the cart:', async function (this: CustomWorld, table: DataTable) {
  const products = table.raw().flat();
  for (const product of products) {
    await this.inventoryPage.addToCart(product);
    this.selectedProducts.push(product);
  }
});

When('I remove {string} from the cart from the Products page', async function (this: CustomWorld, product: string) {
  await this.inventoryPage.removeFromCart(product);
  this.selectedProducts = this.selectedProducts.filter(p => p !== product);
});

When('I sort the products by {string}', async function (this: CustomWorld, option: string) {
  await this.inventoryPage.sortBy(option);
});

Then('I should see {int} products listed', async function (this: CustomWorld, count: number) {
  expect(await this.inventoryPage.getProductCount()).toBe(count);
});

Then('the cart badge should show {string}', async function (this: CustomWorld, count: string) {
  expect(await this.inventoryPage.getCartBadgeCount()).toBe(count);
});

Then('the products should be sorted by price ascending', async function (this: CustomWorld) {
  const prices = await this.inventoryPage.getProductPrices();
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Then('the products should be sorted by price descending', async function (this: CustomWorld) {
  const prices = await this.inventoryPage.getProductPrices();
  expect(prices).toEqual([...prices].sort((a, b) => b - a));
});

Then('the products should be sorted by name descending', async function (this: CustomWorld) {
  const names = await this.inventoryPage.getProductNames();
  expect(names).toEqual([...names].sort().reverse());
});
