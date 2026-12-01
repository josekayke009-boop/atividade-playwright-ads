const { test, expect } = require('../support/fixtures');
const { novoUsuario } = require('../support/dados');
const { criarConta, excluirConta } = require('../support/conta-api');
const { abrirPaginaInicial, irParaLogin, fazerLogin, verificarLogadoComo, registrarEvidencia } = require('../support/passos');

test.describe('TC02 - Login User with correct email and password', () => {
  const usuario = novoUsuario();

  // Pré-condição: uma conta existente, criada pela API só para este teste.
  test.beforeEach(async ({ request }) => {
    await criarConta(request, usuario);
  });

  test.afterEach(async ({ request }) => {
    await excluirConta(request, usuario);
  });

  test('Fazer login com e-mail e senha corretos e excluir a conta', {
    annotation: {
      type: 'Descrição',
      description: 'Entra com uma conta válida, confere "Logged in as <nome>" e exclui a conta pela interface.',
    },
  }, async ({ page }, testInfo) => {
    await test.step('1-3. Abrir o site e verificar a página inicial', async () => {
      await abrirPaginaInicial(page);
    });

    await test.step("4-7. Abrir 'Signup / Login' e entrar com dados corretos", async () => {
      await irParaLogin(page);
      await fazerLogin(page, usuario.email, usuario.senha);
    });

    await test.step("8. Verificar 'Logged in as username'", async () => {
      await verificarLogadoComo(page, usuario.nome);
      await registrarEvidencia(page, testInfo, 'tc02-logado');
    });

    await test.step("9-10. Excluir a conta e verificar 'ACCOUNT DELETED!'", async () => {
      await page.getByRole('link', { name: 'Delete Account' }).click();
      await expect(page.getByTestId('account-deleted')).toBeVisible();
      await expect(page.getByTestId('account-deleted')).toHaveText('Account Deleted!');
      await registrarEvidencia(page, testInfo, 'tc02-conta-excluida');
    });
  });
});
