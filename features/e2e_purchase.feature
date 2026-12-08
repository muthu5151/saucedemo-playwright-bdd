@e2e
Feature: End to end purchase flow
  As a shopper I want to purchase products from login to order confirmation

  @smoke
  Scenario: Standard user buys multiple products
    Given I am on the Sauce Demo login page
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the Products page
    When I add the following products to the cart:
      | Sauce Labs Backpack          |
      | Sauce Labs Bike Light        |
      | Sauce Labs Fleece Jacket     |
    Then the cart badge should show "3"
    When I open the shopping cart
    Then the cart should contain the selected products
    When I proceed to checkout
    And I enter checkout information "John", "Doe" and "600001"
    Then the order overview should list the selected products
    And the item total should equal the sum of the product prices
    And the grand total should equal item total plus tax
    When I finish the order
    Then I should see the order confirmation "Thank you for your order!"
    When I go back to the Products page
    Then the cart should be empty
    When I logout
    Then I should be back on the login page
