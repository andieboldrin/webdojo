describe('Cadastro Automation Exercise', () => {
  it('Deve cadastrar com sucesso', () => {
    cy.visit('https://www.automationexercise.com/login')

    cy.get('[data-qa="signup-name"]').type('Andie Boldrin')
    cy.get('[data-qa="signup-email"]').type('andieboldrin@yahoo.com.br')
    cy.get('[data-qa="signup-button"]').click()

    cy.get('[data-qa="password"]').type('123456789')
    cy.get('[data-qa="first_name"]').type('Andie')
    cy.get('[data-qa="last_name"]').type('Boldrin')
    cy.get('[data-qa="address"]').type('Rua xxxxx')
    cy.get('[data-qa="state"]').type('RS')
    cy.get('[data-qa="city"]').type('Caxias do Sul')
    cy.get('[data-qa="zipcode"]').type('99999-999')
    cy.get('[data-qa="mobile_number"]').type('+55 54 999999999')

    cy.get('[data-qa="create-account"]').click()

  })
})