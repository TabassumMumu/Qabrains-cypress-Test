
export class Form {

    Name() {
        return cy.get('[name="name"]')
    }

    Email() {
        return cy.get('[name="email"]')
    }

    ContactNumber(){
        return cy.get('[name="contact"]')
    }

    Date(){
        return cy.get('[name="date"]')
    }

    UploadFile(){
        return cy.get('[name="file"]')
    }

    Color(){
        return cy.get('[for="Green"] > [name="color"]')
    }

    Food(){
        return cy.get('[for="Pizza"] > [name="food"]')
    }

    CountryDropdown(){
        return cy.get('[name="country"]')
    }

    SubmitButton(){
        return cy.contains('button', 'Submit')
    }
    
    Toaster(){
        return cy.get('.toaster')
    }
    


}