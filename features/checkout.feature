Feature: Checkout Functionality

  @checkoutpage
  Scenario: To checkout added products
    Given When user is on Checkout page
    When User clicks on Checkout Button
    Then Your Checkout Information page is displayed