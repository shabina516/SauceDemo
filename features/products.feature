Feature: Add products to cart functionality

  @cart
  Scenario: Add multiple products to cart
    Given User is on the product listing page
    # Datatable using rows()
    When User clicks on Add to Cart button for multiple products
      | Product |
      | Sauce Labs Bolt T-Shirt |
      | Sauce Labs Onesie |
    # Datatable using hashes()  
    When User clicks on Add to Cart button for additional products
      | Product |
      | Sauce Labs Backpack |
      | Sauce Labs Fleece Jacket |
    # Datatable using rowHash()
    When User clicks on Add to Cart button for two more products
      | Product1 | Sauce Labs Bike Light |
      | Product2 | Test.allTheThings() T-Shirt (Red) |
    Then The cart icon should display the correct product count