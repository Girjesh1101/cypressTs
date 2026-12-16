import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  private pageTitle = '[data-test="title"]';
  private inventoryItems = '[data-test="inventory-item"]';
  private cartBadge = '[data-test="shopping-cart-badge"]';
  private cartLink = '[data-test="shopping-cart-link"]';

  verifyPageLoaded(): void {
    cy.get(this.pageTitle).should('have.text', 'Products');
  }

  verifyItemsDisplayed(count: number): void {
    cy.get(this.inventoryItems).should('have.length', count);
  }

  addItemToCart(itemSlug: string): void {
    // e.g. 'sauce-labs-backpack'
    cy.get(`[data-test="add-to-cart-${itemSlug}"]`).click();
  }

  verifyCartCount(count: number): void {
    cy.get(this.cartBadge).should('have.text', String(count));
  }

  openCart(): void {
    cy.get(this.cartLink).click();
  }
}
