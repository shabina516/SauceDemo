const { Before, After, setDefaultTimeout  } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
require('dotenv').config();
setDefaultTimeout(60000);
const ProductsPage  = require('../pages/ProductsPage');

Before('@login', async function () {
  this.browser = await chromium.launch({ headless: true });
  const context = await this.browser.newContext();
  this.page = await context.newPage();
});

Before('@cart', async function() {
  this.browser = await chromium.launch({ headless: true });
  const context = await this.browser.newContext();
  this.page = await context.newPage();
  await this.page.goto('https://www.saucedemo.com');
  await this.page.fill('#user-name', process.env.TEST_USERNAME);
  await this.page.fill('#password', process.env.TEST_PASSWORD);
  await this.page.click('#login-button');
  this.productsPage = new ProductsPage(this.page);

});

After(async function () {
  await this.browser.close();
});