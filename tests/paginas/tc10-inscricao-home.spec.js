const { test, expect } = require('../support/fixtures');
const { novoUsuario } = require('../support/dados');
const { abrirPaginaInicial, registrarEvidencia } = require('../support/passos');

test.describe('TC10 - Verify Subscription in home page', () => {
  test('Assinar a newsletter pelo rodapé da página inicial', {
    annotation: {
      type: 'Descrição',
      description: 'Rola até o rodapé, informa um e-mail no campo SUBSCRIPTION e confere a mensagem de sucesso.',
    },
  }, async ({ page }, testInfo) => {
    const { email } = novoUsuario();
    const rodape = page.locator('#footer');

    await test.step('1-3. Abrir o site e verificar a página inicial', async () => {
      await abrirPaginaInicial(page);
    });

    await test.step('4. Rolar até o rodapé', async () => {
      await rodape.scrollIntoViewIfNeeded();
      await expect(rodape).toBeInViewport();
    });

    await test.step("5. Verificar o texto 'SUBSCRIPTION'", async () => {
      await expect(rodape.getByRole('heading', { name: 'Subscription' })).toBeVisible();
    });

    await test.step('6. Informar o e-mail e clicar na seta', async () => {
      await rodape.getByPlaceholder('Your email address').fill(email);
      await rodape.locator('#subscribe').click();
    });

    await test.step("7. Verificar 'You have been successfully subscribed!'", async () => {
      await expect(page.getByText('You have been successfully subscribed!')).toBeVisible();
      await registrarEvidencia(page, testInfo, 'tc10-inscricao-confirmada');
    });
  });
});
