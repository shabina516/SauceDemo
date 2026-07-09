const { Given, When, Then} = require('@cucumber/cucumber');
const LoginPage = require('../pages/LoginPage');
require('dotenv').config();
const {expect} = require ('@playwright/test');

Given('the user is on the login page', async function () {
    this.loginPage = new LoginPage(this.page); //we create a new propert of world loginPage & assign with LoginPage instance so it can be shared across
    await this.loginPage.goto('https://www.saucedemo.com');
    
});

When('the user enters {string} credentials', async function (username) {
  const passwordKey = username.toUpperCase() + '_PASSWORD';
  const password = process.env[passwordKey];
  await this.loginPage.enterCredentials(username, password);
});

When('the user enters username and invalid password', async function () {
  const username = process.env.INV_USERNAME;
  const password = process.env.INV_PASSWORD;
  await this.loginPage.enterCredentials(username, password);
});

When('the user clicks the login button', async function () {
  await this.loginPage.clickLogin();
});

Then('the user should see the products page', async function () {
  await this.loginPage.checkURL('https://www.saucedemo.com/inventory.html');
});

Then('the user should see the error message for invalid login', async function () {
  await this.loginPage.checkIvalidLoginErrorMessage();
});

