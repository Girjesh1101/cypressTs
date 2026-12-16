import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { User } from '../../types';

describe('Login Feature', () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();
  let validUser: User;
  let lockedUser: User;
  let invalidUser: User;

  before(() => {
    cy.fixture('users').then((users) => {
      validUser = users.validUser;
      lockedUser = users.lockedUser;
      invalidUser = users.invalidUser;
    });
  });

  beforeEach(() => {
    loginPage.open();
  });

  it('should login with valid credentials', () => {
    loginPage.login(validUser.username, validUser.password);
    inventoryPage.verifyUrlContains('/inventory.html');
    inventoryPage.verifyPageLoaded();
  });

  it('should show error for invalid credentials', () => {
    loginPage.login(invalidUser.username, invalidUser.password);
    loginPage.verifyErrorMessage('Username and password do not match');
  });

  it('should show error for locked out user', () => {
    loginPage.login(lockedUser.username, lockedUser.password);
    loginPage.verifyErrorMessage('this user has been locked out');
  });
});
