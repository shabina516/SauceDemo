const {Given,When,Then} = require('@cucumber/cucumber');
const {expect} = require('@playwright/test');
require('dotenv').config();
const ProductsPage  = require('../pages/ProductsPage');

Given('User is on the product listing page', async function(){
   await expect(this.page.locator('.title')).toHaveText('Products');
});

When('User clicks on Add to Cart button for multiple products', async function(dataTable){
   const searchProducts = dataTable.rows().map(row => row[0]);
   console.log('Products to add:', searchProducts); // add this
   await this.productsPage.addProductsToCart(searchProducts);
});

When('User clicks on Add to Cart button for additional products', async function (dataTable) {
   const searchProducts = dataTable.hashes().map(row=>row.Product); 
   console.log('Products to add:', searchProducts);
   await this.productsPage.addProductsToCart(searchProducts);
});

When('User clicks on Add to Cart button for two more products', async function (dataTable) {
   const products = dataTable.rowsHash(); 
   const product1 = products['Product1'];
   const product2 = products['Product2'];
   const searchProducts = [product1, product2];
   console.log('Products to add:', searchProducts);
   await this.productsPage.addProductsToCart(searchProducts);
});

Then('The cart icon should display the correct product count', async function() {
    await this.productsPage.checkCartCount();
    const count = this.productsPage.cartCount;
    console.log('Cart count is:', count);   
});



