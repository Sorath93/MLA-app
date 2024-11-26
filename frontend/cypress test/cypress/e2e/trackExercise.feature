Feature: Track an exercise

  Scenario: Successfully track an exercise

    Given I open the website and login in

    When I enter my exercise details

    And I click the save activity button

    Then I should see a message telling me my exercise has been saved

  Scenario: Missing details when tracking an exercise

    Given I open the website and login into my account

    When I do not enter my exercise details

    And If I attempt to save the activity

    Then I should not see successful save message