Feature: Login functionality

  Background: 
    Given the user is on the login page
  
  @login
  Scenario Outline: Successful login with valid credentials
    When the user enters "<username>" credentials
    And the user clicks the login button
    Then the user should see the products page

    Examples: 
      | username        |
      | standard_user   |
      | standard_user   |

  @login
  Scenario: Invalid login with invalid credentials
    When the user enters username and invalid password
    And the user clicks the login button
    Then the user should see the error message for invalid login