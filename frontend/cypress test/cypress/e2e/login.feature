Feature: Login to a website

  Scenario: Successful login

    Given I open the website

    When I enter my username "chloetest2" and password "chloetest2"

    And I click the login button

    Then I should be logged in


  Scenario: Unsuccessful login

    Given I open the website to the login screen

    When I enter the wrong user information of username "wrongUser" and password "wrongPassword"

    And I click on the login button

    Then I should not be logged in