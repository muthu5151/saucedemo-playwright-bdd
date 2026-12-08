import { BeforeAll, AfterAll, Before, After, Status, ITestCaseHookParameter } from '@cucumber/cucumber';
import { chromium, firefox, webkit, Browser } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { CustomWorld } from './world';
import { config } from '../config/env';

let browser: Browser;

BeforeAll(async function () {
  fs.mkdirSync('reports/screenshots', { recursive: true });
  const launcher = { chromium, firefox, webkit }[config.browser];
  browser = await launcher.launch({ headless: config.headless, slowMo: config.slowMo });
});

Before(async function (this: CustomWorld) {
  this.browser = browser;
  this.context = await browser.newContext({ viewport: { width: 1366, height: 768 } });
  this.context.setDefaultTimeout(config.timeout);
  this.page = await this.context.newPage();
  this.initPages();
});

After(async function (this: CustomWorld, { result, pickle }: ITestCaseHookParameter) {
  if (result?.status === Status.FAILED) {
    const safeName = pickle.name.replace(/[^a-z0-9]/gi, '_').slice(0, 80);
    const file = path.join('reports', 'screenshots', `${safeName}_${Date.now()}.png`);
    const image = await this.page.screenshot({ path: file, fullPage: true });
    // attach to report (shown in the HTML report)
    await this.attach(image, 'image/png');
  }
  await this.page.close();
  await this.context.close();
});

AfterAll(async function () {
  await browser.close();
});
