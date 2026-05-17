describe("Authentication", () => {
  it("shows register form", () => {
    cy.visit("/register");
    cy.get("input[id='email']").should("be.visible");
    cy.get("input[id='password']").should("be.visible");
    cy.contains("Create Account").should("be.visible");
  });

  it("shows login form", () => {
    cy.visit("/login");
    cy.get("input[id='email']").should("be.visible");
    cy.contains("Sign in").should("be.visible");
  });

  it("shows validation errors on empty submit", () => {
    cy.visit("/login");
    cy.get("button[type='submit']").click();
    cy.contains("Enter a valid email").should("be.visible");
  });

  it("navigates from login to register", () => {
    cy.visit("/login");
    cy.contains("Register").click();
    cy.url().should("include", "/register");
  });
});
