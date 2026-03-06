/// <reference types="cypress" />

describe('Suíte de Testes Refatorada - Site RBS', () => {

    beforeEach(() => {
        // Ignora erros de scripts de terceiros
        Cypress.on('uncaught:exception', () => false);

        cy.visit('https://qualidade.apprbs.com.br/site', { timeout: 60000 });
        cy.wait(3000);
    });

    it('Deve validar a existência de elementos base no topo', () => {
        // Valida se o corpo e os primeiros elementos visíveis carregaram
        cy.get('body').find('div, a, img').filter(':visible').first().should('exist');
    });

    it('Deve validar links de redes sociais via Custom Command', () => {
        cy.verificarRedesSociais();
    });

    it('Deve validar o carregamento de imagens via Custom Command', () => {
        cy.validarImagemPrincipal();
    });

    it('Deve validar o Menu Mobile via Custom Command', () => {
        cy.abrirMenuMobile('iphone-xr');
    });

});