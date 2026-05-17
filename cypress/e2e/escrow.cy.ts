describe("Escrow flow", () => {
  beforeEach(() => cy.bypassAuth());

  it("shows connect wallet prompt on dashboard", () => {
    cy.visit("/dashboard");
    cy.contains("Connect your Stellar wallet").should("be.visible");
  });

  it("new escrow page renders form", () => {
    cy.visit("/escrow/new");
    cy.contains("Create Escrow").should("be.visible");
  });

  it("shows validation on empty escrow form submit", () => {
    cy.visit("/escrow/new");
    cy.get("button[type='submit']").click();
    cy.contains("Title must be at least 3 characters").should("be.visible");
  });
});
