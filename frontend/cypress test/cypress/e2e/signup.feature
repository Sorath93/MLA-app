Feature: Signup to a website

  Scenario: Unsuccessful signup

    Given I open the website and click the signup button

    When I enter my username "new" and password "new1"

    And I click the signup button

    Then I should be be informed user already exists