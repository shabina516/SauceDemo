const BasePage = require('./BasePage');
const {expect} = require('@playwright/test');

class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    this.productCards = this.page.locator('.inventory_item_description');
    this.cartButton = this.page.locator('.shopping_cart_badge');
    this.cartCount = 0;
  }
  
  async addToCart(product){

    console.log('Adding product:', product);
    const item = product.trim();
    const card = this.productCards.filter({ hasText: item }); //it finds the div card that has text {product} anywhere inside it
    const count = await card.count();
    console.log('Cards found:', count); 
    await card.locator('button.btn_inventory').click();

  }

  async addProductsToCart(products){

    for (const product of products)
      {
        await this.addToCart(product); 
        this.incrementCartCount();
      }

  }

  incrementCartCount(){
    this.cartCount++;
  }

  async checkCartCount(){

    await expect(this.cartButton).toHaveText(this.cartCount.toString());
          
  }

  showCartCount(){
    console.log('Cart Count'+ this.cartCount.toString());
  }

}

module.exports = ProductsPage;