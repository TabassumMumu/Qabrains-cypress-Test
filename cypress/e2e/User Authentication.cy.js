
import {Login} from "./Pages/Login"
const login = new Login()
  
beforeEach(() => {
  cy.viewport(1280, 720)           
  cy.visit('https://practice.qabrains.com/')  
})

describe('Login', () => {

  //Answer2: Assert successful login or error message display. Answer3: Test negative login (invalid credentials) and assert error handling.

  it('Blank Field', () => {
    
    login.ClickLogin()
    cy.get('.form-fields > :nth-child(1) > .text-sm')
    .should("contain.text", "Email is a required field")

    cy.get('.form-fields > :nth-child(2) > .text-sm')
    .should("contain.text", "Password is a required field")
  })

  it('Invalid Email and Password', () => {

    login.EnterEmail('qa_ter')
    cy.get('.form-fields > :nth-child(1) > .text-sm')
    .should("contain.text", "Email must be a valid email")
    login.EnterPassword('Pa')
    cy.get('.form-fields > :nth-child(2) > .text-sm')
    .should("contain.text", "Password must be at least 6 characters")
    login.ClickLogin()
    login.Toaster('Your email and password both are invalid!')
    
  })
  
  it('Wrong Email', () => {

    login.EnterEmail('qa_ters@ains.com')
    login.EnterPassword('Password123')
    login.ClickLogin()
    login.Toaster('Your email is invalid!')
  })

  it('Wrong Password', () => {

    login.EnterEmail('qa_testers@qabrains.com')
    login.EnterPassword('assword123')
    login.ClickLogin()
    login.Toaster('Your password is invalid!')
  })

  it('Wrong Email and Password', () => {

    login.EnterEmail('qa_ters@ains.com')
    login.EnterPassword('Pord123')
    login.ClickLogin()
    login.Toaster('Your email and password both are invalid!')

  })

  //Answer1: Automate filling the login form using the provided credentials
  it('Valid Login', () => {

    login.EnterEmail('qa_testers@qabrains.com')
    login.EnterPassword('Password123')
    login.ClickLogin()
    login.Toaster('Login Successful')
  })

})

