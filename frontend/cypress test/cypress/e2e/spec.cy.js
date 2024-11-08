describe("My MLA TEST", () => {
  it("initial test", () => {
    cy.visit("http://localhost");

    cy.contains("Username");
  });
});
