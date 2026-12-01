const { test, expect } = require('../support/fixtures');
const { novoUsuario } = require('../support/dados');
const { excluirConta } = require('../support/conta-api');
const { abrirPaginaInicial, irParaLogin, verificarLogadoComo, registrarEvidencia } = require('../support/passos');

test.describe('TC01 - Register User', () => {
  const usuario = novoUsuario();

  // Limpeza de segurança: se o teste falhar no meio, a conta criada é removida pela API.
  test.afterEach(async ({ request }) => {
    await excluirConta(request, usuario);
  });

  test('Cadastrar um novo usuário e excluir a conta em seguida', {
    annotation: {
      type: 'Descrição',
      description: 'Cadastra um usuário novo pelo formulário completo, confere a mensagem ACCOUNT CREATED!, ' +
        'verifica o login automático e exclui a conta (ACCOUNT DELETED!).',
    },
  }, async ({ page }, testInfo) => {
    await test.step('1-3. Abrir o site e verificar a página inicial', async () => {
      await abrirPaginaInicial(page);
    });

    await test.step("4-5. Clicar em 'Signup / Login' e verificar 'New User Signup!'", async () => {
      await irParaLogin(page);
      await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();
    });

    await test.step('6-7. Informar nome e e-mail e clicar em Signup', async () => {
      await page.getByTestId('signup-name').fill(usuario.nome);
      await page.getByTestId('signup-email').fill(usuario.email);
      await page.getByTestId('signup-button').click();
    });

    await test.step("8. Verificar 'ENTER ACCOUNT INFORMATION'", async () => {
      await expect(page.getByText('Enter Account Information')).toBeVisible();
    });

    await test.step('9. Preencher título, nome, e-mail, senha e data de nascimento', async () => {
      await page.getByLabel('Mr.').check();
      await expect(page.getByTestId('name')).toHaveValue(usuario.nome);
      await expect(page.getByTestId('email')).toHaveValue(usuario.email);
      await page.getByTestId('password').fill(usuario.senha);
      await page.getByTestId('days').selectOption(usuario.dia);
      await page.getByTestId('months').selectOption(usuario.mes);
      await page.getByTestId('years').selectOption(usuario.ano);
    });

    await test.step('10-11. Marcar newsletter e ofertas especiais', async () => {
      await page.getByLabel('Sign up for our newsletter!').check();
      await page.getByLabel('Receive special offers from our partners!').check();
      await expect(page.getByLabel('Sign up for our newsletter!')).toBeChecked();
      await expect(page.getByLabel('Receive special offers from our partners!')).toBeChecked();
    });

    await test.step('12. Preencher dados de endereço', async () => {
      await page.getByTestId('first_name').fill(usuario.primeiroNome);
      await page.getByTestId('last_name').fill(usuario.sobrenome);
      await page.getByTestId('company').fill(usuario.empresa);
      await page.getByTestId('address').fill(usuario.endereco);
      await page.getByTestId('address2').fill(usuario.endereco2);
      await page.getByTestId('country').selectOption(usuario.pais);
      await page.getByTestId('state').fill(usuario.estado);
      await page.getByTestId('city').fill(usuario.cidade);
      await page.getByTestId('zipcode').fill(usuario.cep);
      await page.getByTestId('mobile_number').fill(usuario.celular);
    });

    await test.step("13-14. Clicar em 'Create Account' e verificar 'ACCOUNT CREATED!'", async () => {
      await page.getByTestId('create-account').click();
      await expect(page).toHaveURL(/\/account_created$/);
      await expect(page.getByTestId('account-created')).toHaveText('Account Created!');
      await registrarEvidencia(page, testInfo, 'tc01-conta-criada');
    });

    await test.step("15-16. Clicar em 'Continue' e verificar 'Logged in as'", async () => {
      await page.getByTestId('continue-button').click();
      await verificarLogadoComo(page, usuario.nome);
    });

    await test.step("17-18. Excluir a conta, verificar 'ACCOUNT DELETED!' e clicar em 'Continue'", async () => {
      await page.getByRole('link', { name: 'Delete Account' }).click();
      await expect(page.getByTestId('account-deleted')).toHaveText('Account Deleted!');
      await registrarEvidencia(page, testInfo, 'tc01-conta-excluida');
      await page.getByTestId('continue-button').click();
      await expect(page).toHaveURL('https://www.automationexercise.com/');
    });
  });
});
