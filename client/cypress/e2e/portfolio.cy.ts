describe('Portfolio E2E', () => {
  it('loads the home page', () => {
    cy.visit('/');
    cy.contains('Shuai Ju');
  });

  it('navigates through the navbar', () => {
    cy.visit('/');
    cy.get('header').contains('a', 'About Me').click();
    cy.url().should('include', '/about');
    cy.contains('h1', 'About Me');

    cy.get('header').contains('a', 'Projects').click();
    cy.url().should('include', '/projects');

    cy.get('header').contains('a', 'Contact Me').click();
    cy.url().should('include', '/contact');
  });

  it('validates the sign-in form', () => {
    cy.visit('/');
    cy.get('header a[href$="/signin"]').first().click();
    cy.url().should('include', '/signin');
    cy.contains('h1', 'Sign In');
    cy.get('button[type=submit]').click();
    cy.contains('Email is required.');
  });
});