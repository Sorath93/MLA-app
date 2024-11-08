import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("I open the website", () => {
  cy.visit("http://localhost:80"); // Replace with your website URL
});

When(
  "I enter my username {string} and password {string}",
  (username, password) => {
    cy.get('input[id="formUsername"]').type(username);

    cy.get('input[id="formPassword"]').type(password);
  }
);

And("I click the login button", () => {
  cy.get('button[type="submit"]').click();
});

Then("I should be logged in", () => {
  cy.url().should("eq", "http://localhost/trackExercise"); // Replace with the expected URL after successful login

  cy.contains("Track exercise").should("be.visible"); // Replace with an element or text on the dashboard page
});

Given("I open the website to the login screen", () => {
  cy.visit("http://localhost:80"); // Replace with your website URL
});

When(
  "I enter the wrong user information of username {string} and password {string}",
  (username, password) => {
    cy.get('input[id="formUsername"]').type(username);

    cy.get('input[id="formPassword"]').type(password);
  }
);

And("I click on the login button", () => {
  cy.get('button[type="submit"]').click();
});

Then("I should not be logged in", () => {
  cy.contains("Failed to login").should("be.visible"); // Replace with an element or text on the dashboard page
});
