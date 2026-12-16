import { LoginPage } from '../pages/LoginPage';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Cypress {
    interface Chainable {
      /** Logs in through the UI and lands on inventory page */
      loginAs(username: string, password: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add('loginAs', (username: string, password: string) => {
  const loginPage = new LoginPage();
  loginPage.open();
  loginPage.login(username, password);
});

export {};
