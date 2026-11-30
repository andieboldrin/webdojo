import {personal, company} from '../fixtures/consultancy.json'

describe('Formulário de Consultoria', () => {

    before(()=> {
      cy.log('Isso acontece antes de todos os testes uma única vez')
    })

    beforeEach(() => {
        cy.login()
        cy.goTo('Formulários', 'Consultoria')
    })

  it('Deve solicitar consultoria individual', () => {
    cy.get('input[placeholder="Digite seu nome completo"]').type(personal.name)
    cy.get('input[placeholder="Digite seu email"]').type(personal.email)
    cy.get('input[placeholder="(00) 00000-0000"]')
      .type(personal.phone)
      .should('have.value', '(11) 99999-1000')

    cy.get('#consultancyType').select('Individual')

    //  //span[text()="Pessoa Física"]/..//input
    
    if (personal.personType === 'cpf') {
        cy.contains('span', 'Pessoa Física')
        .parent()
        .find('input')
        .click()
        .should('be.checked')

        cy.contains('span', 'Pessoa Jurídica')
        .parent()
        .find('input')
        .should('be.not.checked')

    }
       // poderia mudar o'span' para 'label' e então remover o .parent - e também mudar o .click() para .check() e funcionaria igual
    //  cy.contains('label', 'Pessoa Física')
    //     .find('input')
    //     .check()
    // Testa se o outro campo realmente não foi marcado
   
     if (personal.personType === 'cnpj') {
        cy.contains('span', 'Pessoa Jurídica')
        .parent()
        .find('input')
        .click()
        .should('be.checked')

        cy.contains('span', 'Pessoa Física')
        .parent()
        .find('input')
        .should('be.not.checked')
     }

    cy.contains('label', 'CPF')
       .parent()
       .find('input')
       .type(personal.document)
       .should('have.value', '656.025.300-70')
    
   
    personal.socialChannels.forEach((channel)=> {
        cy.contains('label', channel)
            .find('input')
            .check()
            .should('be.checked')
    })
    
    cy.get('input[type="file"]')
      .selectFile(personal.file, {force: true })

    cy.get('textarea[placeholder="Descreva mais detalhes sobre sua necessidade"]')
      .type(personal.description)
  
    personal.techs.forEach((tech) => {
      cy.get('input[placeholder="Digite uma tecnologia e pressione Enter"]')
      .type(tech)
      .type('{enter}')

    cy.contains('label', 'Tecnologias')
      .parent()
      .contains('span', tech)
      .should('be.visible')
    })

    if (personal.terms === true) {
    cy.contains('label', 'termos de uso')
        .find('input')
        .check()
    }
       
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

  it('Deve solicitar consultoria In Company', () => {

    cy.get('input[placeholder="Digite seu nome completo"]').type(company.name)
    cy.get('input[placeholder="Digite seu email"]').type(company.email)
    cy.get('input[placeholder="(00) 00000-0000"]')
      .type(company.phone)
      .should('have.value', '(11) 99999-1000')

    cy.get('#consultancyType').select('Individual')

    //  //span[text()="Pessoa Física"]/..//input
    
    if (company.personType === 'cpf') {
        cy.contains('span', 'Pessoa Física')
        .parent()
        .find('input')
        .click()
        .should('be.checked')

        cy.contains('span', 'Pessoa Jurídica')
        .parent()
        .find('input')
        .should('be.not.checked')

    }
       // poderia mudar o'span' para 'label' e então remover o .parent - e também mudar o .click() para .check() e funcionaria igual
    //  cy.contains('label', 'Pessoa Física')
    //     .find('input')
    //     .check()
    // Testa se o outro campo realmente não foi marcado
   
     if (company.personType === 'cnpj') {
        cy.contains('span', 'Pessoa Jurídica')
        .parent()
        .find('input')
        .click()
        .should('be.checked')

        cy.contains('span', 'Pessoa Física')
        .parent()
        .find('input')
        .should('be.not.checked')
     }

    cy.contains('label', 'CNPJ')
       .parent()
       .find('input')
       .type(company.document)
     //  .should('have.value', '656.025.300-70')
    
   
    company.socialChannels.forEach((channel)=> {
        cy.contains('label', channel)
            .find('input')
            .check()
            .should('be.checked')
    })
    
    cy.get('input[type="file"]')
      .selectFile(company.file, {force: true })

    cy.get('textarea[placeholder="Descreva mais detalhes sobre sua necessidade"]')
      .type(company.description)
  
    company.techs.forEach((tech) => {
      cy.get('input[placeholder="Digite uma tecnologia e pressione Enter"]')
      .type(tech)
      .type('{enter}')

    cy.contains('label', 'Tecnologias')
      .parent()
      .contains('span', tech)
      .should('be.visible')
    })

    if (company.terms === true) {
    cy.contains('label', 'termos de uso')
        .find('input')
        .check()
    }
       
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



