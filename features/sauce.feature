Feature: SauceDemo Automation

  Background:
    Given I navigate to "https://www.saucedemo.com/"

  Scenario: Verify standard user can login
    When I login with "standard_user" and "secret_sauce"
    Then I should see the inventory page title "Products"

  Scenario: Validate locked out user error
    When I login with "locked_out_user" and "secret_sauce"
    Then I should see the error message "Epic sadface: Sorry, this user has been locked out."

  Scenario Outline: Verify product sorting by price
    When I login with "standard_user" and "secret_sauce"
    And I sort products by "<option>"
    Then products should be ordered by price "<order>"

    Examples:
      | option              | order     |
      | Price (low to high) | low-high  |
      | Price (high to low) | high-low  |

  Scenario: Successful E2E purchase flow
    When I login with "standard_user" and "secret_sauce"
    And I add "Sauce Labs Backpack" to the cart
    And I complete the checkout with "John", "Doe", and "12121"
    Then I should see the checkout "Complete!" message    