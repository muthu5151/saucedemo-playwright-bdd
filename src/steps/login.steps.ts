import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { users } from '../utils/testData';

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

Given('I am on the Sauce Demo login page', async function (this: CustomWorld) {
  await this.loginPage.open();
  await expect(this.loginPage.loginButton()).toBeVisible();
});

Given('I am logged in as the standard user', async function (this: CustomWorld) {
  await this.loginPage.open();
  await this.loginPage.login(users.standard.username, users.standard.password);
  expect(await this.inventoryPage.getTitle()).toBe('Products');
});

Given('the browser cookies and local storage are cleared', async function (this: CustomWorld) {
  await this.context.clearCookies();
  await this.page.evaluate(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });
});

When('I login with username {string} and password {string}', async function (this: CustomWorld, user: string, pwd: string) {
  await this.loginPage.login(user, pwd);
});

When('I logout', async function (this: CustomWorld) {
  await this.inventoryPage.logout();
});

When('I dismiss the login error message', async function (this: CustomWorld) {
  await this.loginPage.dismissError();
});

When('I navigate directly to the URL {string}', async function (this: CustomWorld, url: string) {
  await this.page.goto(url);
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

Then('a login error message should be displayed', async function (this: CustomWorld) {
  await expect(this.loginPage.errorMessage()).toBeVisible();
});

Then('no login error message should be displayed', async function (this: CustomWorld) {
  await expect(this.loginPage.errorMessage()).toBeHidden();
});

Then('the login form should be visible', async function (this: CustomWorld) {
  await expect(this.loginPage.usernameInput()).toBeVisible();
  await expect(this.loginPage.passwordInput()).toBeVisible();
  await expect(this.loginPage.loginButton()).toBeVisible();
});

Then('the username and password fields should not be highlighted as invalid', async function (this: CustomWorld) {
  // TODO: verify locator - relies on the "input_error" CSS class applied to the fields on error
  await expect(this.loginPage.usernameInput()).not.toHaveClass(/input_error/);
  await expect(this.loginPage.passwordInput()).not.toHaveClass(/input_error/);
});

Then('the browser URL should end with {string}', async function (this: CustomWorld, suffix: string) {
  await expect(this.page).toHaveURL(new RegExp(`${escapeRegExp(suffix)}$`));
});

Then('the browser URL should not contain {string}', async function (this: CustomWorld, fragment: string) {
  await expect(this.page).not.toHaveURL(new RegExp(escapeRegExp(fragment)));
});

Then('the page header title should be {string}', async function (this: CustomWorld, title: string) {
  await expect(this.inventoryPage.titleLabel()).toHaveText(title);
});

Then('the Products title should not be displayed', async function (this: CustomWorld) {
  await expect(this.inventoryPage.titleLabel()).toBeHidden();
});

Then('no product information should be displayed', async function (this: CustomWorld) {
  await expect(this.inventoryPage.productItems()).toHaveCount(0);
});
