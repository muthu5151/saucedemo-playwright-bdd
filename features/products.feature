@products
Feature: Products catalogue
  Background:
    Given I am logged in as the standard user

  @smoke
  Scenario: Product list is displayed
    Then I should see 6 products listed

  Scenario Outline: Sort products
    When I sort the products by "<sort option>"
    Then <expectation>

    Examples:
      | sort option         | expectation                                         |
      | Price (low to high) | the products should be sorted by price ascending    |
      | Price (high to low) | the products should be sorted by price descending   |
      | Name (Z to A)       | the products should be sorted by name descending    |
