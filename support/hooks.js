const { Before, After, setDefaultTimeout  } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
require('dotenv').config();
setDefaultTimeout(60000);
const ProductsPage  = require('../pages/ProductsPage');

//without order
Before('@login', async function () {
  this.browser = await chromium.launch({ headless: false });
  const context = await this.browser.newContext();
  this.page = await context.newPage();
});

//with order
Before({ tags:'@cart or @checkoutpage', order:1 }, async function() {
  this.browser = await chromium.launch({ headless: false });
  const context = await this.browser.newContext();
  this.page = await context.newPage();
  await this.page.goto('https://www.saucedemo.com');
  await this.page.fill('#user-name', process.env.TEST_USERNAME);
  await this.page.fill('#password', process.env.TEST_PASSWORD);
  await this.page.click('#login-button');
  this.productsPage = new ProductsPage(this.page);

});

Before ({ tags:'@checkoutpage',order:2 }, async function(){
  await this.productsPage.addToCart('Sauce Labs Backpack');
  await this.productsPage.addToCart('Sauce Labs Bike Light');
  await this.productsPage.cartButton.click();
});

After(async function () {
  await this.browser.close();
});