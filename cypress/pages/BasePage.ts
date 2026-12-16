export class BasePage {
  visit(path: string = '/'): void {
    cy.visit(path);
  }

  verifyUrlContains(text: string): void {
    cy.url().should('include', text);
  }
}
