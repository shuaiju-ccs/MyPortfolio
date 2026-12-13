import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'https://shuaiju-ccs.github.io/MyPortfolio',
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: false,
    viewportWidth: 1280,
    viewportHeight: 800
  },
  video: true
});