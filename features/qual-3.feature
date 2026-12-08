@suite:saucedemo-login-inventory @env:qa @owner:manual-qa @story:QUAL-3 @priority:p1
Feature: SauceDemo Login and Inventory Page
  # Reviewed against QUAL-3.
  # Traceability notation: US-<ID>/AC-<n> refers to the nth acceptance criterion (by order of appearance) of that user story.
  # Note: the QUAL-3 scope mentions "sort", but no sorting acceptance criteria are defined, so no sorting tests are included.
  # Retired IDs (not reused): TC-00011 (merged into TC-00022), TC-00021 (not traceable to an AC; non-deterministic).
  # Automation notes:
  #  - The base URL comes from the framework config (BASE_URL), so the Background re-uses the existing login page step.
  #  - Account preconditions (active / locked-out user, empty cart) are guaranteed by the static SauceDemo accounts and a fresh browser context per scenario.

  Background:
    Given I am on the Sauce Demo login page

  # ---------------------------------------------------------------
  # US-LOGIN-01: Login with valid credentials
  # ---------------------------------------------------------------

  @id:TC-00001 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p1 @story:QUAL-3 @positive
  Scenario: Registered user logs in with valid credentials and is redirected to the inventory page
    # Traceability: US-LOGIN-01/AC-1
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the Products page
    And the browser URL should end with "/inventory.html"
    And no login error message should be displayed

  @id:TC-00002 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p1 @story:QUAL-3 @positive @ui
  Scenario: Inventory page displays the "Products" title after successful login
    # Traceability: US-LOGIN-01/AC-2
    When I login with username "standard_user" and password "secret_sauce"
    Then the browser URL should end with "/inventory.html"
    And the page header title should be "Products"

  @id:TC-00003 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p1 @story:QUAL-3 @positive @ui
  Scenario: Inventory page displays the available products after successful login
    # Traceability: US-LOGIN-01/AC-3
    When I login with username "standard_user" and password "secret_sauce"
    Then the inventory list should display the following products:
      | product name                      |
      | Sauce Labs Backpack               |
      | Sauce Labs Bike Light             |
      | Sauce Labs Bolt T-Shirt           |
      | Sauce Labs Fleece Jacket          |
      | Sauce Labs Onesie                 |
      | Test.allTheThings() T-Shirt (Red) |

  @id:TC-00004 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p2 @story:QUAL-3 @positive @ui
  Scenario: Shopping cart icon is displayed on the inventory page
    # Traceability: US-LOGIN-01/AC-4
    When I login with username "standard_user" and password "secret_sauce"
    Then the shopping cart icon should be displayed in the top-right of the page header
    And no item count badge should be displayed on the cart icon
    And the cart badge should show "0"

  # ---------------------------------------------------------------
  # US-LOGIN-02: Login with invalid credentials
  # ---------------------------------------------------------------

  @id:TC-00005 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p1 @story:QUAL-3 @negative
  Scenario: Login fails with an invalid username and a valid password
    # Traceability: US-LOGIN-02/AC-1, AC-2, AC-3, AC-4
    When I login with username "invalid_user" and password "secret_sauce"
    Then a login error message should be displayed
    And I should see the login error "Epic sadface: Username and password do not match any user in this service"
    And I should be back on the login page
    And the browser URL should not contain "/inventory.html"

  @id:TC-00006 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p1 @story:QUAL-3 @negative
  Scenario: Login fails with a valid username and an invalid password
    # Traceability: US-LOGIN-02/AC-1, AC-2, AC-3, AC-4
    When I login with username "standard_user" and password "wrong_password"
    Then a login error message should be displayed
    And I should see the login error "Epic sadface: Username and password do not match any user in this service"
    And I should be back on the login page
    And the browser URL should not contain "/inventory.html"

  @id:TC-00007 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p2 @story:QUAL-3 @negative
  Scenario: Login fails when both username and password are invalid
    # Traceability: US-LOGIN-02/AC-1, AC-2, AC-3, AC-4
    When I login with username "invalid_user" and password "wrong_password"
    Then I should see the login error "Epic sadface: Username and password do not match any user in this service"
    And I should be back on the login page
    And the browser URL should not contain "/inventory.html"

  @id:TC-00008 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p3 @story:QUAL-3 @negative @edge
  Scenario: Username is case-sensitive
    # Traceability: US-LOGIN-02/AC-1, AC-3, AC-4
    When I login with username "STANDARD_USER" and password "secret_sauce"
    Then I should see the login error "Epic sadface: Username and password do not match any user in this service"
    And I should be back on the login page
    And the browser URL should not contain "/inventory.html"

  @id:TC-00009 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p3 @story:QUAL-3 @negative @edge
  Scenario: Login fails when the username contains leading or trailing whitespace
    # Traceability: US-LOGIN-02/AC-1, AC-3, AC-4
    # The username value contains exactly one leading and one trailing space.
    When I login with username " standard_user " and password "secret_sauce"
    Then I should see the login error "Epic sadface: Username and password do not match any user in this service"
    And I should be back on the login page
    And the browser URL should not contain "/inventory.html"

  @id:TC-00010 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p2 @story:QUAL-3 @negative
  Scenario: Locked-out user cannot access the application
    # Traceability: US-LOGIN-02/AC-1, AC-2, AC-4 (ancillary; AC-3 not applicable - locked-out message is not covered by an AC)
    When I login with username "locked_out_user" and password "secret_sauce"
    Then I should see the login error "Epic sadface: Sorry, this user has been locked out."
    And I should be back on the login page
    And the browser URL should not contain "/inventory.html"

  @id:TC-00024 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p3 @story:QUAL-3 @negative @edge
  Scenario: Password is case-sensitive
    # Traceability: US-LOGIN-02/AC-1, AC-3, AC-4
    When I login with username "standard_user" and password "SECRET_SAUCE"
    Then I should see the login error "Epic sadface: Username and password do not match any user in this service"
    And I should be back on the login page
    And the browser URL should not contain "/inventory.html"

  @id:TC-00025 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p3 @story:QUAL-3 @negative @edge
  Scenario: Login fails when credentials contain special characters
    # Traceability: US-LOGIN-02/AC-1, AC-3, AC-4
    When I login with username "' OR '1'='1" and password "' OR '1'='1"
    Then I should see the login error "Epic sadface: Username and password do not match any user in this service"
    And I should be back on the login page
    And the browser URL should not contain "/inventory.html"

  # ---------------------------------------------------------------
  # US-LOGIN-03: Validate mandatory login fields
  # ---------------------------------------------------------------

  @id:TC-00012 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p1 @story:QUAL-3 @negative
  Scenario: Login without entering a username displays a validation error
    # Traceability: US-LOGIN-03/AC-1, AC-3
    # Both fields are left empty and the Login button is clicked.
    When I login with username "" and password ""
    Then a login error message should be displayed
    And I should see the login error "Epic sadface: Username is required"
    And I should be back on the login page

  @id:TC-00013 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p1 @story:QUAL-3 @negative
  Scenario: Login with a username but no password displays a validation error
    # Traceability: US-LOGIN-03/AC-2, AC-3
    When I login with username "standard_user" and password ""
    Then a login error message should be displayed
    And I should see the login error "Epic sadface: Password is required"
    And I should be back on the login page

  @id:TC-00014 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p2 @story:QUAL-3 @negative
  Scenario: Login with a password but no username displays a validation error
    # Traceability: US-LOGIN-03/AC-1, AC-3
    When I login with username "" and password "secret_sauce"
    Then a login error message should be displayed
    And I should see the login error "Epic sadface: Username is required"
    And I should be back on the login page

  @id:TC-00015 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p1 @story:QUAL-3 @negative
  Scenario: Application does not navigate to the inventory page when both fields are empty
    # Traceability: US-LOGIN-03/AC-3
    When I login with username "" and password ""
    Then the login form should be visible
    And the browser URL should not contain "/inventory.html"
    And the Products title should not be displayed

  @id:TC-00023 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p1 @story:QUAL-3 @negative
  Scenario: Application does not navigate to the inventory page when the password is missing
    # Traceability: US-LOGIN-03/AC-2, AC-3
    When I login with username "standard_user" and password ""
    Then the login form should be visible
    And the browser URL should not contain "/inventory.html"
    And the Products title should not be displayed

  @id:TC-00016 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p4 @story:QUAL-3 @negative @ui
  Scenario: Validation error can be dismissed
    # Traceability: Ancillary (no AC) - follow-up state of US-LOGIN-03/AC-1
    Given I login with username "" and password ""
    And I should see the login error "Epic sadface: Username is required"
    When I dismiss the login error message
    Then no login error message should be displayed
    And the username and password fields should not be highlighted as invalid
    And I should be back on the login page

  # ---------------------------------------------------------------
  # US-INV-01: View inventory products
  # ---------------------------------------------------------------

  @id:TC-00017 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p1 @story:QUAL-3 @positive
  Scenario: All available products are displayed with the correct product count
    # Traceability: US-INV-01/AC-1, AC-3
    Given I am logged in as the standard user
    Then I should see the Products page
    And I should see 6 products listed
    And the inventory list should display the following products:
      | product name                      |
      | Sauce Labs Backpack               |
      | Sauce Labs Bike Light             |
      | Sauce Labs Bolt T-Shirt           |
      | Sauce Labs Fleece Jacket          |
      | Sauce Labs Onesie                 |
      | Test.allTheThings() T-Shirt (Red) |
    And no product should be displayed more than once

  @id:TC-00018 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p1 @story:QUAL-3 @positive @ui
  Scenario: Each product displays name, description, price, image and Add to cart button
    # Traceability: US-INV-01/AC-2
    Given I am logged in as the standard user
    Then each of the 6 products should display a non-empty name
    And each of the 6 products should display a non-empty description
    And each of the 6 products should display a price formatted as dollars and two decimals
    And each of the 6 products should display a product image that is rendered without a broken-image icon
    And each of the 6 products should display a button labelled "Add to cart"

  @id:TC-00020 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p3 @story:QUAL-3 @positive @ui
  Scenario: Add to cart button state and cart badge update when a product is added
    # Traceability: Ancillary (no AC) - QUAL-3 scope "select products for purchase"; related to US-INV-01/AC-2 and US-LOGIN-01/AC-4
    Given I am logged in as the standard user
    And the cart badge should show "0"
    When I add the following products to the cart:
      | Sauce Labs Backpack |
    Then the button for "Sauce Labs Backpack" should be labelled "Remove"
    And the cart badge should show "1"

  @id:TC-00022 @automated @suite:saucedemo-login-inventory @env:qa @owner:manual-qa @priority:p2 @story:QUAL-3 @negative @security
  Scenario: Unauthenticated user cannot access the inventory page directly
    # Traceability: Ancillary (no AC) - QUAL-3 scope "securely log in" / "navigation between pages"
    Given the browser cookies and local storage are cleared
    When I navigate directly to the URL "https://www.saucedemo.com/inventory.html"
    Then I should be back on the login page
    And I should see the login error "Epic sadface: You can only access '/inventory.html' when you are logged in."
    And no product information should be displayed
