describe('Formulário de Consultoria', () => {

    before(()=> {
      cy.log('Isso acontece antes de todos os testes uma única vez')
    })

    beforeEach(() => {
        cy.login()
        cy.goTo('Formulários', 'Consultoria')
    } )

  it('Deve solicitar consultoria individual', () => {

      // const consultancyForm = {
      //   name: 'Fernando Papito',
      //   email: 'papito@teste.com.br',
      //   phone: '11 99999-1000',
      //   consultancyType: 'Individual',
      //   personType: 'cpf',
      //   document: '65602530070',
      //   socialChannels: [
      //     'Instagram',
      //     'LinkedIn',
      //     'Udemy',
      //     'YouTube',
      //     'Indicação de Amigo'
      //   ],
      //   file: './cypress/fixtures/document.pdf',
      //   description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrs standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letrasetsktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.',
      //   techs: [
      //     'Cypress',
      //     'Selenium',
      //     'Playwright',
      //     'Robot Framework',
      //     'Web DriverIO'
      //   ],
      //   terms: true
      // }

    cy.get('input[placeholder="Digite seu nome completo"]').type('Fernando Papito')
    cy.get('input[placeholder="Digite seu email"]').type('papito@webdojo.com')
    cy.get('input[placeholder="(00) 00000-0000"]')
      .type('11 99999-1000')
      .should('have.value', '(11) 99999-1000')

    cy.get('#consultancyType').select('Individual')

    //  //span[text()="Pessoa Física"]/..//input

    cy.contains('span', 'Pessoa Física')
        .parent()
        .find('input')
        .click()
        .should('be.checked')

    // poderia mudar o'span' para 'label' e então remover o .parent - e também mudar o .click() para .check() e funcionaria igual
    //  cy.contains('label', 'Pessoa Física')
    //     .find('input')
    //     .check()

    // Testa se o outro campo realmente não foi marcado
    cy.contains('span', 'Pessoa Jurídica')
        .parent()
        .find('input')
        .should('be.not.checked')

    cy.contains('label', 'CPF')
       .parent()
       .find('input')
       .type('65602530070')
       .should('have.value', '656.025.300-70')
    
    const socialChannels = [
      'Instagram',
      'LinkedIn',
      'Udemy',
      'YouTube',
      'Indicação de Amigo'
    ]

    socialChannels.forEach((channel)=> {
        cy.contains('label', channel)
            .find('input')
            .check()
            .should('be.checked')
    })
    
    cy.get('input[type="file"]')
      .selectFile('./cypress/fixtures/document.pdf', {force: true })

    cy.get('textarea[placeholder="Descreva mais detalhes sobre sua necessidade"]')
      .type('Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrs standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letrasetsktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.')
  
    const techs = [
      'Cypress',
      'Selenium',
      'Playwright',
      'Robot Framework',
      'Web DriverIO'
    ]

    techs.forEach((tech) => {
      cy.get('input[placeholder="Digite uma tecnologia e pressione Enter"]')
      .type(tech)
      .type('{enter}')

    cy.contains('label', 'Tecnologias')
      .parent()
      .contains('span', tech)
      .should('be.visible')
    })

    cy.contains('label', 'termos de uso')
        .find('input')
        .check()
       
    cy.contains('button', 'Enviar formulário')
        .click()
    
    cy.get('.modal', {timeout: 7000})
      .should('be.visible')
      .find('.modal-content')
      .should('be.visible')
      .and('have.text', 'Sua solicitação de consultoria foi enviada com sucesso! Em breve, nossa equipe entrará em contato através do email fornecido.')

    // cy.contains('Sua solicitação de consultoria foi enviada com sucesso! Em breve, nossa equipe entrará em contato através do email fornecido.')
    //     .should('be.visible')
  })

  it('Deve verificar os campos obrigatórios', () => {
    cy.contains('button', 'Enviar formulário')
        .click()
    
    cy.contains('label', 'Nome Completo')
        .parent()
        .find('p')
        .should('be.visible')
        .should('have.text', 'Campo obrigatório')
        .and('have.class', 'text-red-400')
        .and('have.css', 'color', 'rgb(248, 113, 113)')
    
    cy.contains('label', 'Email')
        .parent()
        .find('p')
        .should('be.visible')
        .should('have.text', 'Campo obrigatório')
        .and('have.class', 'text-red-400')
        .and('have.css', 'color', 'rgb(248, 113, 113)')
    
      cy.contains('label', 'termos de uso')
        .parent()
        .find('p')
        .should('be.visible')
        .should('have.text', 'Você precisa aceitar os termos de uso')
        .and('have.class', 'text-red-400')
        .and('have.css', 'color', 'rgb(248, 113, 113)')


  })

  afterEach(()=> {
    cy.log('Isso acontece depois de cada teste')
  })

  after(()=> {
      cy.log('Isso acontece depois de todos os testes uma única vez')
    })

})



