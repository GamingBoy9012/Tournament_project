describe('Tournament Hub', () => {
  it('loads the home page and main navigation', () => {
    cy.visit('/');
    cy.contains('Tournament Hub').should('be.visible');
    cy.contains('Browse Tournaments').should('be.visible');
    cy.get('nav').should('contain', 'Tournaments');
  });

  it('opens the registration page', () => {
    cy.visit('/');
    cy.contains('Register').click();
    cy.url().should('include', '/register');
    cy.contains('Create account').should('be.visible');
  });
});
