import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private cartItems = '[data-test="inventory-item"]';
  private itemName = '[data-test="inventory-item-name"]';

  verifyItemCount(count: number): void {
    cy.get(this.cartItems).should('have.length', count);
  }

  verifyItemPresent(name: string): void {
    cy.get(this.itemName).should('contain.text', name);
  }
}
