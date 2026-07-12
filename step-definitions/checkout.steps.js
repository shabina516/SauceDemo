const {Given,When,Then} = require('@cucumber/cucumber');
const CheckoutPage = require('../pages/CheckoutPage');

Given('When user is on Checkout page', async function () {
  console.log('System displays Checkout page');
  this.checkoutPage = new CheckoutPage(this.page);
});

When('User clicks on Checkout Button', async function () {
  await this.checkoutPage.clickCheckoutButton();
});

Then('Your Checkout Information page is displayed', async function () {
  console.log('Landed on final page');
});