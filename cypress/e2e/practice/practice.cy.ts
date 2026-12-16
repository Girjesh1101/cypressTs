import { Login } from "../../types/eventHub";


describe('practice standalone', ()=>{

    it('end to end journey', ()=>{

        const url: string  = 'https://practicesoftwaretesting.com/';
        cy.visit(url);


        const loginData : Login = {email: 'customer@practicesoftwaretesting.com', password: 'welcome01'};

        cy.contains('a', 'Sign in').should('be.visible').click();
        cy.get('[data-test="email"]').should('be.visible').type(loginData.email);
        cy.get('#password').should('be.visible').type(loginData.password);
        cy.get('.btnSubmit').should('be.enabled').click();
        cy.url().should('not.include', '/login');

        // home button and dashboard task
        cy.contains('a', 'Home').should('be.visible').click();

        cy.get('.card-title', {timeout: 10000}).should('be.visible').then((productName)=>{

            cy.log("first : ",productName.first().text());

            const allProductName = [...productName].map((val)=> {
                return val.innerText;
            })

            cy.log(JSON.stringify(allProductName));
        })

        cy.get('.card-title', {timeout: 100000}).first().click();
        cy.get('#btn-add-to-cart').should('be.visible').click();



        cy.get('#toast-container').then((alert)=>{
            cy.log(alert.text());
        })

    });
})