describe('Login Automation Exercise', () => {
  it('Deve logar com sucesso', () => {
    cy.visit('https://www.automationexercise.com/login')

    cy.get('[data-qa="login-email"]').type('andieboldrin@yahoo.com.br')
    cy.get('[data-qa="login-password"]').type('123456789')
    
    //cy.contains('button', 'Login')
    cy.get('[data-qa="login-button"]')
       .click()
    })
})