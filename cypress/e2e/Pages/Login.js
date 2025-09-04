
export class Login {

    EnterEmail(Email) {
        cy.get('[name="email"]').type(Email)
    }

    EnterPassword(Password) {
        cy.get('[name="password"]').type(Password)
    }

    ClickLogin(){
        cy.get('.btn-submit').click()
    }

    Toaster(Message){
        cy.get('.toaster').should('contain', Message)
    }

}