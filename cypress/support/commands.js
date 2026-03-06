Cypress.Commands.add('verificarRedesSociais', () => {
    cy.scrollTo('bottom');
    cy.get('a[href*="facebook.com"], a[href*="instagram.com"], a[href*="linkedin.com"]')
        .should('exist');
});

Cypress.Commands.add('validarImagemPrincipal', () => {
    cy.get('img:visible').first().should('be.visible')
        .and(($img) => {
            expect($img[0].naturalWidth).to.be.greaterThan(0);
        });
});

Cypress.Commands.add('abrirMenuMobile', (device = 'iphone-xr') => {
    cy.viewport(device);
    cy.wait(2000);
    cy.get('a[href*="#"], button, .rb-menu-toggle, .sidenav-trigger').then(($btn) => {
        const menuBtn = $btn.filter(':visible').first();
        cy.wrap(menuBtn).click({ force: true });
    });

    cy.get('div[style*="display: block"], .sidenav, [class*="menu"], .sidenav-overlay')
        .should('exist');
});