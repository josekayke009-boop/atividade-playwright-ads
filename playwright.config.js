// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Configuração do Playwright para a atividade prática de Teste e Qualidade de Software.
 * Site testado: https://www.automationexercise.com
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests',
  // Tempo máximo de cada teste (o site de treino às vezes demora para responder).
  timeout: 60_000,
  expect: { timeout: 10_000 },
  // Cada teste usa dados próprios (e-mail único), então podem rodar em paralelo.
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // Uma nova tentativa ajuda quando o site público oscila; falhas reais continuam aparecendo no relatório.
  retries: 1,
  workers: process.env.CI ? 1 : 3,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: 'https://www.automationexercise.com',
    // O site marca os elementos com o atributo data-qa; assim getByTestId() usa esse atributo.
    testIdAttribute: 'data-qa',
    // Evidências: print de todos os testes e trace/vídeo quando algum falhar.
    screenshot: 'on',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    locale: 'en-US',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
