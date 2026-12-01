const { test, expect } = require('../support/fixtures');
const { abrirPaginaInicial, registrarEvidencia } = require('../support/passos');

test.describe('TC07 - Verify Test Cases Page', () => {
  test('Abrir a página Test Cases pelo menu', {
    annotation: {
      type: 'Descrição',
      description: 'Clica no botão Test Cases do menu e confere que a página com a lista de casos de teste abriu.',
    },
  }, async ({ page }, testInfo) => {
    await test.step('1-3. Abrir o site e verificar a página inicial', async () => {
      await abrirPaginaInicial(page);
    });

    await test.step("4. Clicar no botão 'Test Cases'", async () => {
      await page.locator('#header').getByRole('link', { name: 'Test Cases' }).click();
    });

    await test.step('5. Verificar que a página Test Cases abriu', async () => {
      await expect(page).toHaveURL('https://www.automationexercise.com/test_cases');
      await expect(page).toHaveTitle('Automation Practice Website for UI Testing - Test Cases');
      await expect(page.getByRole('heading', { name: 'Test Cases', exact: true })).toBeVisible();
      await expect(page.getByText('Test Case 1: Register User')).toBeVisible();
      await registrarEvidencia(page, testInfo, 'tc07-pagina-test-cases');
    });
  });
});
