const { test, expect } = require('../support/fixtures');
const { novoUsuario } = require('../support/dados');
const { criarConta, excluirConta } = require('../support/conta-api');
const { abrirPaginaInicial, irParaLogin, registrarEvidencia } = require('../support/passos');

test.describe('TC05 - Register User with existing email', () => {
  const usuarioExistente = novoUsuario();

  // Pré-condição: o e-mail já precisa estar cadastrado.
  test.beforeEach(async ({ request }) => {
    await criarConta(request, usuarioExistente);
  });

  test.afterEach(async ({ request }) => {
    await excluirConta(request, usuarioExistente);
  });

  test('Tentar cadastrar um e-mail que já existe', {
    annotation: {
      type: 'Descrição',
      description: 'Tenta um novo cadastro com o e-mail de uma conta existente e confere o erro "Email Address already exist!".',
    },
  }, async ({ page }, testInfo) => {
    await test.step('1-3. Abrir o site e verificar a página inicial', async () => {
      await abrirPaginaInicial(page);
    });

    await test.step("4-5. Clicar em 'Signup / Login' e verificar 'New User Signup!'", async () => {
      await irParaLogin(page);
      await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
    });

    await test.step('6-7. Informar nome e e-mail já cadastrado e clicar em Signup', async () => {
      await page.getByTestId('signup-name').fill('Outro Nome');
      await page.getByTestId('signup-email').fill(usuarioExistente.email);
      await page.getByTestId('signup-button').click();
    });

    await test.step("8. Verificar o erro 'Email Address already exist!'", async () => {
      await expect(page.getByText('Email Address already exist!')).toBeVisible();
      await expect(page).toHaveURL(/\/signup$/);
      await registrarEvidencia(page, testInfo, 'tc05-erro-email-existente');
    });
  });
});
