import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';

describe('Cart Feature', () => {
  const inventoryPage = new InventoryPage();
  const cartPage = new CartPage();

  beforeEach(() => {
    cy.fixture('users').then((users) => {
      cy.loginAs(users.validUser.username, users.validUser.password);
    });
  });

  it('should display all products', () => {
    inventoryPage.verifyItemsDisplayed(6);
  });

  it('should add an item to the cart', () => {
    inventoryPage.addItemToCart('sauce-labs-backpack');
    inventoryPage.verifyCartCount(1);
    inventoryPage.openCart();
    cartPage.verifyItemCount(1);
    cartPage.verifyItemPresent('Sauce Labs Backpack');
  });
});
