
export class Ecommerce {

    Email() {
        return cy.get('[name="email"]')
    }

    Password() {
        return cy.get('[name="password"]')
    }

    LoginButton(){
        return cy.contains('button', 'Login')
    }

     AddtoCart() {
        return cy.get('.products > :nth-child(1) > .flex > .border')
    }

     Favicon(){
        return cy.xpath("(//button[contains(@class,'favorite')])[1]")
    }

    CheckoutButton(){
        return cy.contains('button', 'Checkout')
    }

    FirstName() {
        return cy.get(':nth-child(2) > .form-control')
    }

    LastName() {
        return cy.get(':nth-child(3) > .form-control')
    }

    ZIPCode() {
        return cy.get(':nth-child(4) > .form-control')
    }

    ContinueButton(){
        return cy.contains('button', 'Continue')
    }

    FinishButton(){
        return cy.contains('button', 'Finish')
    }

    Filter(){
        return cy.get('#product-sort > .flex > .inline-flex')
    }

    
}