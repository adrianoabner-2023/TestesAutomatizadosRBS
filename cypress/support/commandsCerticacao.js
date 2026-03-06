// cypress/support/commands.js

Cypress.Commands.add('ignorarErrosApp', () => {
    Cypress.on('uncaught:exception', () => false);
});

Cypress.Commands.add('clicarProximoRB', () => {
    cy.get('.rbBtnNext', { timeout: 10000 }).first().click({ force: true });
});

Cypress.Commands.add('preencherCampoRB', (index, valor) => {
    cy.get('.rb-form-field-input', { timeout: 10000 })
        .eq(index)
        .scrollIntoView()
        .clear({ force: true })
        .type(valor, { force: true })
        .blur(); // Garante que máscaras e validações sejam disparadas
});

Cypress.Commands.add('validarSeExisteErroRB', () => {
    // Verifica se o botão de próximo ainda existe (indicando que não avançou por erro)
    // ou se há classes de erro visíveis
    cy.get('body').then(($body) => {
        const temClasseErro = $body.find('.invalid, .rb-form-field-error').length > 0;
        const botaoAindaExiste = $body.find('.rbBtnNext').length > 0;
        expect(temClasseErro || botaoAindaExiste).to.be.true;
    });
});