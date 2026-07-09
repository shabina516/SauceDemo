const { setWorldConstructor, World } = require('@cucumber/cucumber');

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.browser = null; //We are adding own properties this.browser & this.page because World class is empty
    this.page = null; //We create under world so that it becomes shareable across the project
  }
}

setWorldConstructor(CustomWorld);