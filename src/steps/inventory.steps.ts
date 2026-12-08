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

Then('the inventory list should display the following products:', async function (this: CustomWorld, table: DataTable) {
  const expected = table.hashes().map(row => row['product name'].trim());
  const actual = await this.inventoryPage.getProductNames();
  expect([...actual].sort()).toEqual([...expected].sort());
});

Then('no product should be displayed more than once', async function (this: CustomWorld) {
  const names = await this.inventoryPage.getProductNames();
  expect(new Set(names).size).toBe(names.length);
});

Then('each of the {int} products should display a non-empty name', async function (this: CustomWorld, count: number) {
  const names = await this.inventoryPage.getProductNames();
  expect(names).toHaveLength(count);
  for (const name of names) {
    expect(name.length).toBeGreaterThan(0);
  }
});

Then('each of the {int} products should display a non-empty description', async function (this: CustomWorld, count: number) {
  const descriptions = await this.inventoryPage.getProductDescriptions();
  expect(descriptions).toHaveLength(count);
  for (const description of descriptions) {
    expect(description.length).toBeGreaterThan(0);
  }
});

Then('each of the {int} products should display a price formatted as dollars and two decimals', async function (this: CustomWorld, count: number) {
  const prices = await this.inventoryPage.getProductPriceTexts();
  expect(prices).toHaveLength(count);
  for (const price of prices) {
    expect(price).toMatch(/^\$\d+\.\d{2}$/);
  }
});

Then('each of the {int} products should display a product image that is rendered without a broken-image icon', async function (this: CustomWorld, count: number) {
  expect(await this.inventoryPage.getProductImageCount()).toBe(count);
  await expect.poll(() => this.inventoryPage.getBrokenImageCount()).toBe(0);
});

Then('each of the {int} products should display a button labelled {string}', async function (this: CustomWorld, count: number, label: string) {
  const labels = await this.inventoryPage.getProductButtonLabels();
  expect(labels).toHaveLength(count);
  for (const actual of labels) {
    expect(actual).toBe(label);
  }
});

Then('the button for {string} should be labelled {string}', async function (this: CustomWorld, product: string, label: string) {
  await expect(this.inventoryPage.productButton(product)).toHaveText(label);
});

Then('the shopping cart icon should be displayed in the top-right of the page header', async function (this: CustomWorld) {
  await expect(this.inventoryPage.cartLink()).toBeVisible();
  expect(await this.inventoryPage.isCartIconInTopRight()).toBe(true);
});

Then('no item count badge should be displayed on the cart icon', async function (this: CustomWorld) {
  await expect(this.inventoryPage.cartBadge()).toHaveCount(0);
});
