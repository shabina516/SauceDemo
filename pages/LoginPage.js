const BasePage = require('./BasePage');
const {expect} = require('@playwright/test');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.username = this.page.getByPlaceholder('Username');
    this.password = this.page.getByPlaceholder('Password');
    this.signInBtn = this.page.locator('#login-button');
    this.errorContainer = this.page.locator('h3[data-test="error"]');
    this.invalidLoginMessage = "Epic sadface: Username and password do not match any user in this service";
  }

  async enterCredentials(user, passkey) {
    await this.username.fill(user);
    await this.password.fill(passkey);
  }

  async clickLogin() {
    await this.signInBtn.click();
  }

  async checkURL(url)
  {
    await expect(this.page).toHaveURL(url);
  }

  async checkIvalidLoginErrorMessage()
  {
    await expect(this.errorContainer).toHaveText(this.invalidLoginMessage);
  }
}

module.exports = LoginPage;