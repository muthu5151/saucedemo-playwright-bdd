@cart
Feature: Shopping cart
  Background:
    Given I am logged in as the standard user

  @smoke
  Scenario: Add products to the cart
    When I add the following products to the cart:
      | Sauce Labs Backpack     |
      | Sauce Labs Bike Light   |
    Then the cart badge should show "2"
    When I open the shopping cart
    Then the cart should contain the selected products

  Scenario: Remove a product from the cart page
    When I add the following products to the cart:
      | Sauce Labs Backpack     |
      | Sauce Labs Bolt T-Shirt |
    And I open the shopping cart
    And I remove "Sauce Labs Backpack" from the cart page
    Then the cart should contain 1 item
    And the cart badge should show "1"

  Scenario: Remove a product from the Products page
    When I add the following products to the cart:
      | Sauce Labs Onesie |
    And I remove "Sauce Labs Onesie" from the cart from the Products page
    Then the cart badge should show "0"
