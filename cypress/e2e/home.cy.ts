describe("Home page", () => {
  beforeEach(() => cy.visit("/"));

  it("displays the NovaTrust brand", () => {
    cy.contains("NovaTrust").should("be.visible");
  });

  it("shows key feature sections", () => {
    cy.contains("Trustless Escrow").should("be.visible");
    cy.contains("Full Transparency").should("be.visible");
    cy.contains("Crypto Payments").should("be.visible");
    cy.contains("Automated Refunds").should("be.visible");
  });

  it("Get Started navigates to register", () => {
    cy.contains("Get Started").click();
    cy.url().should("include", "/register");
  });
});
