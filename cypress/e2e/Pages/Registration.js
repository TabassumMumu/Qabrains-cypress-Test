
export class Registration {

    NameField() {
        return cy.get('[name="name"]')
    }

    CountryField() {
        return cy.get('[name="country"]')
    }

    AccountType(){
        return cy.get('[name="account"]')
    }

    EmailField(){
        return cy.get('[name="email"]')
    }

    PasswordField(){
        return cy.get('[name="password"]')
    }

    ConfirmPasswordField(){
        return cy.get('[name="confirm_password"]')
    }

    SignUpButton() {
        return cy.contains('button','submit')
    }


}