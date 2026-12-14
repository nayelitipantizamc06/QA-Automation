
describe('Prueba E2E - Compra en SauceDemo', () => {

  it('Debe permitir comprar dos productos correctamente', () => {

    cy.visit('/');

    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('contain', 'Products');

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

    cy.get('.shopping_cart_badge').should('have.text', '2');

    cy.get('.shopping_cart_link').click();

    cy.get('.cart_item').should('have.length', 2);
    cy.contains('.inventory_item_name', 'Sauce Labs Backpack').should('be.visible');
    cy.contains('.inventory_item_name', 'Sauce Labs Bike Light').should('be.visible');

    cy.get('[data-test="checkout"]').click();

    cy.get('[data-test="firstName"]').type('Nayeli');
    cy.get('[data-test="lastName"]').type('Tipantiza');
    cy.get('[data-test="postalCode"]').type('170175');

    cy.get('[data-test="continue"]').click();

    cy.get('.cart_item').should('have.length', 2);

    cy.get('.summary_subtotal_label')
      .should('be.visible')
      .and('contain', 'Item total: $39.98');

    cy.get('[data-test="finish"]').click();

    cy.get('.complete-header')
      .should('be.visible')
      .and('contain', 'Thank you for your order!');

  });

});