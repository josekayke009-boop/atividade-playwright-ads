const { test, expect } = require('../support/fixtures');
const { novoUsuario } = require('../support/dados');
const { abrirPaginaInicial, irParaLogin, fazerLogin, registrarEvidencia } = require('../support/passos');

test.describe('TC03 - Login User with incorrect email and password', () => {
  test('Tentar login com e-mail e senha incorretos', {
    annotation: {
      type: 'Descrição',
      description: 'Usa um e-mail que não existe no site e confere a mensagem de erro de login.',
    },
  }, async ({ page }, testInfo) => {
    // Usuário gerado na hora e nunca cadastrado: garante que os dados são inválidos.
    const usuarioInexistente = novoUsuario();

    await test.step('1-3. Abrir o site e verificar a página inicial', async () => {
      await abrirPaginaInicial(page);
    });

    await test.step("4-7. Abrir 'Signup / Login' e entrar com dados incorretos", async () => {
      await irParaLogin(page);
      await fazerLogin(page, usuarioInexistente.email, 'SenhaErrada123');
    });

    await test.step("8. Verificar o erro 'Your email or password is incorrect!'", async () => {
      await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
      await expect(page.getByText(/Logged in as/)).toBeHidden();
      await registrarEvidencia(page, testInfo, 'tc03-erro-de-login');
    });
  });
});
