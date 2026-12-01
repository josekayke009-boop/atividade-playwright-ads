const { test, expect } = require('../support/fixtures');
const { novoUsuario } = require('../support/dados');
const { criarConta, excluirConta } = require('../support/conta-api');
const { abrirPaginaInicial, irParaLogin, fazerLogin, verificarLogadoComo, registrarEvidencia } = require('../support/passos');

test.describe('TC04 - Logout User', () => {
  const usuario = novoUsuario();

  test.beforeEach(async ({ request }) => {
    await criarConta(request, usuario);
  });

  // A conta não é excluída pela interface neste cenário, então é removida pela API no final.
  test.afterEach(async ({ request }) => {
    await excluirConta(request, usuario);
  });

  test('Fazer login e depois logout', {
    annotation: {
      type: 'Descrição',
      description: 'Entra com uma conta válida, clica em Logout e confere que voltou para a página de login.',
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
      await registrarEvidencia(page, testInfo, 'tc04-logado');
    });

    await test.step("9. Clicar em 'Logout'", async () => {
      await page.getByRole('link', { name: 'Logout' }).click();
    });

    await test.step('10. Verificar que voltou para a página de login', async () => {
      await expect(page).toHaveURL(/\/login$/);
      await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
      await expect(page.getByRole('link', { name: 'Signup / Login' })).toBeVisible();
      await expect(page.getByText(/Logged in as/)).toBeHidden();
      await registrarEvidencia(page, testInfo, 'tc04-apos-logout');
    });
  });
});
