Cypress.Commands.add('fillConsultancyForm', (form) => {
    cy.get('input[placeholder="Digite seu nome completo"]').type(form.name)
    cy.get('input[placeholder="Digite seu email"]').type(form.email)
    cy.get('input[placeholder="(00) 00000-0000"]')
      .type(form.phone)
      //.should('have.value', '(11) 99999-1000')

    cy.get('#consultancyType').select('Individual')
    //Outra forma: 
    //cy.contains('label', 'Tipo de Consultoria')
    //  .parent()
    //  .find('select')
    //  .select(form.consultancyType)

    //  //span[text()="Pessoa Física"]/..//input
    
    if (form.personType === 'cpf') {
        cy.contains('span', 'Pessoa Física')
        .parent()
        .find('input')
        .click()
        .should('be.checked')

        cy.contains('span', 'Pessoa Jurídica')
        .parent()
        .find('input')
        .should('be.not.checked')

        cy.contains('label', 'CPF')
       .parent()
       .find('input')
       .type(form.document)
       //.should('have.value', '656.025.300-70')
    }
       // poderia mudar o'span' para 'label' e então remover o .parent - e também mudar o .click() para .check() e funcionaria igual
    //  cy.contains('label', 'Pessoa Física')
    //     .find('input')
    //     .check()
    // Testa se o outro campo realmente não foi marcado
   
     if (form.personType === 'cnpj') {
        cy.contains('span', 'Pessoa Jurídica')
        .parent()
        .find('input')
        .click()
        .should('be.checked')

        cy.contains('span', 'Pessoa Física')
        .parent()
        .find('input')
        .should('be.not.checked')
        
         cy.contains('label', 'CNPJ')
       .parent()
       .find('input')
       .type(form.document)
       //.should('have.value', '656.025.300-70')
     }

   
    
   
    form.socialChannels.forEach((channel)=> {
        cy.contains('label', channel)
            .find('input')
            .check()
            .should('be.checked')
    })
    
    cy.get('input[type="file"]')
      .selectFile(form.file, {force: true })

    cy.get('textarea[placeholder="Descreva mais detalhes sobre sua necessidade"]')
      .type(form.description)
  
    form.techs.forEach((tech) => {
      cy.get('input[placeholder="Digite uma tecnologia e pressione Enter"]')
      .type(tech)
      .type('{enter}')

    cy.contains('label', 'Tecnologias')
      .parent()
      .contains('span', tech)
      .should('be.visible')
    })

    if (form.terms === true) {
    cy.contains('label', 'termos de uso')
        .find('input')
        .check()
    }
})

Cypress.Commands.add('submitConsultancyForm', () => {
    cy.contains('button', 'Enviar formulário')
        .click()
})

Cypress.Commands.add('validateConsultancyModal', () => {
    cy.get('.modal', {timeout: 7000})
      .should('be.visible')
      .find('.modal-content')
      .should('be.visible')
      .and('have.text', 'Sua solicitação de consultoria foi enviada com sucesso! Em breve, nossa equipe entrará em contato através do email fornecido.')
})