import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("I open the website and click the signup button", () => {
  cy.visit("http://localhost");
  cy.get("a").click();
});

When(
  "I enter my username {string} and password {string}",
  (username, password) => {
    cy.get('input[id="formBasicEmail"]').type(username);

    cy.get('input[id="formBasicPassword"]').type(password);
  }
);

And("I click the signup button", () => {
  cy.get('button[type="submit"]').click();
});

Then("I should be be informed user already exists", () => {
  cy.contains("User already exists - please log in").should("be.visible"); // Replace with an element or text on the dashboard page
});
