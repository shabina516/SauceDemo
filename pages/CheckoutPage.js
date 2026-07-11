const BasePage = require('./BasePage');

class CheckoutPage extends BasePage{
    constructor(page){
     super(page);
     this.checkoutButton = this.page.getByRole('button',{name:'Checkout'});
    }

    async clickCheckoutButton(){
     await this.checkoutButton.click();
    }
}

module.exports = CheckoutPage;