import * as dotenv from 'dotenv';
dotenv.config();

export const config = {
  baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
  browser: (process.env.BROWSER || 'chromium') as 'chromium' | 'firefox' | 'webkit',
  headless: (process.env.HEADLESS || 'true') !== 'false',
  slowMo: Number(process.env.SLOWMO || 0),
  timeout: 30_000
};
