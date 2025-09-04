
import {Registration} from "./Pages/Registration"
const Reg = new Registration()

beforeEach(() => {
  cy.viewport(1280, 720)           
  cy.visit('https://practice.qabrains.com/')  
})

describe('Registration', () => {

    it('Registration Field Presence and Accessibility',()=>{
        //Answer3: Automate navigation to “Registration” and “ForgotPassword” submodules.
        
        cy.get('#registration > .text').click()

        //Answer 4:Verify the presence and accessibility of all form fields and buttons.
        // Presence
        Reg.NameField().should('exist').and('be.visible')
        Reg.CountryField().should('exist').and('be.visible')
        Reg.AccountType().should('exist').and('be.visible')
        Reg.EmailField().should('exist').and('be.visible')
        Reg.PasswordField()
            .should('exist')
            .and('be.visible')
        Reg.ConfirmPasswordField()
            .should('exist')
            .and('be.visible')

        // Accessibility
        Reg.NameField().should('be.enabled')
        Reg.CountryField().should('be.enabled')
        Reg.AccountType().should('be.enabled')
        Reg.EmailField().should('be.enabled')
        Reg.PasswordField().should('be.enabled')
        Reg.ConfirmPasswordField().should('be.enabled')
        Reg.SignUpButton().should('be.enabled')

    })

})

describe('Password', () => {

    it('Auto Complete and Maksking Check',()=>{
        
        
        cy.get('#registration > .text').click()
        
        //Answer: Assert that the password field uses proper masking and autocomplete attributes
        
        Reg.PasswordField()
            .should('exist')
            .and('be.visible')
            .and('have.attr', 'type', 'password')             
            .and('have.attr', 'autocomplete', 'new-password') 

    
        Reg.ConfirmPasswordField()
            .should('exist')
            .and('be.visible')
            .and('have.attr', 'type', 'password')             
            .and('have.attr', 'autocomplete', 'new-password')
        Reg.SignUpButton().should('exist').and('be.visible')
       
    })

})