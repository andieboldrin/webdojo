describe('Login e cadastro mesnalidade Minha Escola', () => {
  it('Deve logar com sucesso', () => {
    cy.visit('https://testes-web.3wedesenv.com.br/login')

    cy.contains('label', 'Usuário')
       .parent()
       .find('input')
       .type('demo1')

    cy.contains('label', 'Senha')
       .parent()
       .find('input')
       .type('101010')
    
    cy.contains('button', 'Entrar').click()
   
    cy.get('body').then(($body) => {
      if ($body.find('#meobClose').length > 0) {
        cy.get('#meobClose').click()
      }
    })

    cy.get('h1.aw-page-title')
      .should('be.visible')
      .and('have.text', 'Bem Vindo');

    cy.get('#menu-button > i').click()

    cy.contains('span', 'Mensalidade fácil')
        .parent()
        .click()
    
    cy.contains('span','Cadastrar mensalidades')
      .parent()
      .click()
    
    cy.get('h1.aw-page-title')
      .should('be.visible')
      .and('have.text', 'Cadastrar mensalidades');
  
    cy.get('[data-item-value="7812Andie"]').dblclick()


      cy.get('#frm\\:desComunicado')
      .type(`teste emissao`)

    cy.get('[id="frm:vlrConta_input"]')
      .type('900')
      .blur()

    cy.get('[id="frm:vlrConta_input"]')  
      .should('have.value', '9,00')

    cy.get('[id="frm:vencto_input"]')
      .should('be.visible')
      .type('24/11/2026', { delay: 50 })
      .type('{esc}')             



  })
})

