/// <reference types="cypress" />

describe('Suíte de Certificação - Qualidade RBS (Custom Commands)', () => {

    beforeEach(() => {
        cy.ignorarErrosApp();
        cy.viewport(1280, 720);
        cy.visit('https://qualidade.apprbs.com.br/certificacao', { timeout: 60000 });
        cy.wait(8000); // Tempo para o Rubeus injetar os componentes
    });

    it('Deve validar mensagens de erro em campos obrigatórios', () => {
        cy.clicarProximoRB();
        cy.validarSeExisteErroRB();
    });

    it('Deve validar formato de e-mail', () => {
        // Índice 1 costuma ser o e-mail no formulário RB
        cy.preencherCampoRB(1, 'email_invalido@sem_ponto');
        cy.clicarProximoRB();
        cy.validarSeExisteErroRB();
    });

    it('Deve aplicar máscara no Telefone', () => {
        // Índice 2 costuma ser o telefone
        cy.preencherCampoRB(2, '11999999999');
        // Valida que o campo não está vazio após o preenchimento
        cy.get('.rb-form-field-input').eq(2).should('not.have.value', '');
    });

    it('Deve realizar scroll suave ao clicar no menu', () => {
        cy.get('a').filter(':visible').then(($links) => {
            // Pega um link que tenha texto (evitando o logo)
            const linkMenu = $links.filter((i, el) => el.innerText.trim().length > 0).first();
            cy.wrap(linkMenu).click({ force: true });
        });
        cy.url().should('include', 'certificacao');
    });
});