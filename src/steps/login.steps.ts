import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { users } from '../utils/testData';

Given('I am on the Sauce Demo login page', async function (this: CustomWorld) {
  await this.loginPage.open();
  await expect(this.loginPage.loginButton()).toBeVisible();
});

Given('I am logged in as the standard user', async function (this: CustomWorld) {
  await this.loginPage.open();
  await this.loginPage.login(users.standard.username, users.standard.password);
  expect(await this.inventoryPage.getTitle()).toBe('Products');
});

When('I login with username {string} and password {string}', async function (this: CustomWorld, user: string, pwd: string) {
  await this.loginPage.login(user, pwd);
});

When('I logout', async function (this: CustomWorld) {
  await this.inventoryPage.logout();
});

Then('I should see the Products page', async function (this: CustomWorld) {
  await expect(this.page).toHaveURL(/inventory\.html/);
  expect(await this.inventoryPage.getTitle()).toBe('Products');
});

Then('I should see the login error {string}', async function (this: CustomWorld, message: string) {
  expect(await this.loginPage.getErrorMessage()).toContain(message);
});

Then('I should be back on the login page', async function (this: CustomWorld) {
  await expect(this.loginPage.loginButton()).toBeVisible();
});
