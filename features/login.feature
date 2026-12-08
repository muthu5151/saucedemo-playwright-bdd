@login
Feature: Login
  As a shopper I want to log in to Sauce Demo so that I can buy products

  Background:
    Given I am on the Sauce Demo login page

  @smoke
  Scenario: Successful login with a valid user
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the Products page

  @negative
  Scenario Outline: Login fails with invalid credentials
    When I login with username "<username>" and password "<password>"
    Then I should see the login error "<error>"

    Examples:
      | username        | password     | error                                                                     |
      | locked_out_user | secret_sauce | Sorry, this user has been locked out.                                     |
      | standard_user   | wrong_pass   | Username and password do not match any user in this service               |
      |                 | secret_sauce | Username is required                                                      |
      | standard_user   |              | Password is required                                                      |

  Scenario: Logout returns the user to the login page
    When I login with username "standard_user" and password "secret_sauce"
    And I logout
    Then I should be back on the login page
