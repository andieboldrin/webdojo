describe('Reclame Aqui', () => {

    it('Deve verificar se não há novas mensagens não respondidas', () => {
        cy.visit('https://www.reclameaqui.com.br/empresa/hadou-solucoes-financeiras/')

        // //span[text()="Não respondidas"]/.
        cy.contains('span', 'Não respondidas')
           .click()
        
        //  //p[text()="Ainda não há reclamações para esse filtro"]/.
        cy.contains('label', 'Não respondidas')
        .parent()
        .find('p')
        .should('be.visible')
        .should('have.text', 'Ainda não há reclamações para esse filtro')
  })
})



// Versão do GPT


// describe('Reclame Aqui', () => {

//     it('Deve verificar se não há novas mensagens não respondidas', () => {

//         cy.visit('https://www.reclameaqui.com.br/empresa/hadou-solucoes-financeiras/')

//         cy.contains('Não respondidas')
//             .click()

//         cy.contains(
//             'Ainda não há reclamações para esse filtro',
//             { timeout: 15000 }
//         ).should('be.visible')

//     })

// })
