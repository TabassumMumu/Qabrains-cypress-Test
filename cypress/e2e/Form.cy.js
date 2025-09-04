
import {Form} from "./Pages/FormData"
import 'cypress-file-upload'
const form = new Form()
  
beforeEach(() => {
  cy.viewport(1280, 720)           
  cy.visit('https://practice.qabrains.com/form-submission/')  
})

describe('Form', () => {

    it("checks all fields exist and are visible", () => {

        form.Name().should("exist").and("be.visible")
        form.Email().should("exist").and("be.visible")
        form.ContactNumber().should("exist").and("be.visible")
        form.Date().should("exist").and("be.visible")
        form.CountryDropdown().should("exist").and("be.visible")
        form.SubmitButton().should("exist").and("be.visible")

  })

    it('Form Submition',()=>{

        
        form.Name().type('John')
        form.Email().type('abc@gmail.com')
        form.ContactNumber().type('989809090778')
        form.Date().type('1999-09-08')
        form.UploadFile().attachFile("sample-local-pdf.pdf")
        form.Color().click()
        form.Food().click()
        form.CountryDropdown().select('Bangladesh')               
        form.CountryDropdown().should('have.value', 'Bangladesh')
        form.SubmitButton().click()
        form.Toaster().contains('Form submit successfully.')
    })
})
