Cypress.Commands.add("bypassAuth", (walletAddress = "GTEST_ADDRESS_123") => {
  cy.window().then((win) => {
    win.localStorage.setItem("walletAddress", walletAddress);
  });
});

declare global {
  namespace Cypress {
    interface Chainable {
      bypassAuth(walletAddress?: string): Chainable<void>;
    }
  }
}
