
import 'cypress-drag-drop'
  
beforeEach(() => {
  cy.viewport(1280, 720)           
  cy.visit('https://practice.qabrains.com/drag-drop')  
})

describe('Drop and Drag',()=>{

    it('Drop and Drag',()=>{

        cy.get('.w-30').eq(0)
      .drag('.w-30').eq(2); 


    })


})