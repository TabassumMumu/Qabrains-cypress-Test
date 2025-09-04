

beforeEach(() => {
  cy.viewport(1280, 720)           
  cy.visit('https://practice.qabrains.com/')  
})

describe ('Feedback Mnagement', ()=>{

    it('Feedback', ()=>{

    //Automate leaving feedback in the “Leave Feedback” section and verify it appears in the feedback list.
    const timestamp = Date.now()
    const feedbackMessage = `Automated feedback at ${timestamp}`
    cy.get('.px-4 > .border').clear().type(feedbackMessage)
    cy.get('.ms-auto').click()
    cy.get('#feedback > .px-4').should('contain.text', feedbackMessage)

    })



})