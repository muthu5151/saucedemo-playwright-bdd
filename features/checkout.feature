@checkout
Feature: Checkout validation
  Background:
    Given I am logged in as the standard user
    And I add the following products to the cart:
      | Sauce Labs Backpack |
    And I open the shopping cart
    And I proceed to checkout

  @negative
  Scenario Outline: Checkout information is mandatory
    When I enter checkout information "<first>", "<last>" and "<zip>"
    Then I should see the checkout error "<error>"

    Examples:
      | first | last | zip   | error                          |
      |       | Doe  | 12345 | Error: First Name is required  |
      | John  |      | 12345 | Error: Last Name is required   |
      | John  | Doe  |       | Error: Postal Code is required |
