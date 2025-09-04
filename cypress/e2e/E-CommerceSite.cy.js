
import {Ecommerce} from "./Pages/ECommerce"
const E = new Ecommerce()

import 'cypress-xpath'
  
beforeEach(() => {
  cy.viewport(1280, 720)
  cy.visit('https://practice.qabrains.com/ecommerce/login')
  E.Email().type('test@qabrains.com')
  E.Password().type('Password123')
  E.LoginButton().click()  
})

describe('', ()=>{


    it('Add items to the cart and Checkout', () => {

        E.AddtoCart().click()
        E.CheckoutButton().click()
        E.FirstName().type('Jhon')
        E.LastName().type('Doe')
        E.ZIPCode().type('1213')
        E.ContinueButton().click()
        E.FinishButton().click()
    })

    it('Add items to favorites', () => {

        E.Favicon().click()
    })

    it('Sorting', () => {

        E.Filter().select('A to Z (Asending)')
    })




})