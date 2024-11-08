Given("I open the website and login in", () => {
  cy.visit("http://localhost:80");
  cy.get('input[id="formUsername"]').type("chloetest2");
  cy.get('input[id="formPassword"]').type("chloetest2");
  cy.get('button[type="submit"]').click();
});

When("I enter my exercise details", () => {
  cy.get('button[class="MuiButtonBase-root MuiIconButton-root"]')
    .first()
    .click();

  cy.get('textArea[id="description"]').type("Morning run");
  cy.get('input[id="duration"]').type("60");
});

And("I click the save activity button", () => {
  cy.get('button[type="submit"]').click();
});

Then("I should see a message telling me my exercise has been saved", () => {
  cy.contains("Activity logged successfully! Well done!").should("be.visible");
});

Given("I open the website and login into my account", () => {
  cy.visit("http://localhost:80");
  cy.get('input[id="formUsername"]').type("chloetest2");
  cy.get('input[id="formPassword"]').type("chloetest2");
  cy.get('button[type="submit"]').click();
});

When("I do not enter my exercise details", () => {
  cy.contains("Track exercise").should("be.visible");
});

And("If I attempt to save the activity", () => {
  cy.get('button[type="submit"]').click();
});

Then("I should not see successful save message", () => {
  cy.contains("Activity logged successfully! Well done!").should("not.exist");
});
