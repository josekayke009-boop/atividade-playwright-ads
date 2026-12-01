const path = require('path');
const { test, expect } = require('../support/fixtures');
const { novoUsuario } = require('../support/dados');
const { abrirPaginaInicial, verificarPaginaInicial, registrarEvidencia } = require('../support/passos');

// Arquivo fictício que vai anexado no formulário.
const ARQUIVO_UPLOAD = path.join(__dirname, '..', '..', 'fixtures', 'arquivo-upload.txt');

test.describe('TC06 - Contact Us Form', () => {
  test('Enviar o formulário Contact Us com arquivo anexado', {
    annotation: {
      type: 'Descrição',
      description: 'Preenche o formulário de contato, anexa um arquivo, confirma o alerta do navegador, ' +
        'confere a mensagem de sucesso e volta para a página inicial.',
    },
  }, async ({ page }, testInfo) => {
    const contato = novoUsuario();

    await test.step('1-3. Abrir o site e verificar a página inicial', async () => {
      await abrirPaginaInicial(page);
    });

    await test.step("4-5. Clicar em 'Contact Us' e verificar 'GET IN TOUCH'", async () => {
      await page.getByRole('link', { name: 'Contact us' }).click();
      await expect(page).toHaveURL(/\/contact_us$/);
      await expect(page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible();
      // O script que trata o envio só é ligado ao formulário depois que todos os scripts da página
      // carregam. Esperar o evento "load" evita clicar antes disso (sem usar espera fixa).
      await page.waitForLoadState('load');
    });

    await test.step('6. Informar nome, e-mail, assunto e mensagem', async () => {
      await page.getByTestId('name').fill(contato.nome);
      await page.getByTestId('email').fill(contato.email);
      await page.getByTestId('subject').fill('Atividade Playwright - teste automatizado');
      await page.getByTestId('message').fill('Mensagem de teste enviada pela automação com Playwright.');
      await expect(page.getByTestId('email')).toHaveValue(contato.email);
    });

    await test.step('7. Anexar o arquivo', async () => {
      const campoArquivo = page.locator('input[name="upload_file"]');
      await campoArquivo.setInputFiles(ARQUIVO_UPLOAD);
      await expect(campoArquivo).toHaveValue(/arquivo-upload\.txt$/);
    });

    await test.step("8-9. Clicar em 'Submit' e confirmar o alerta (OK)", async () => {
      // O site abre um confirm() do navegador; o Playwright aceita automaticamente quando ele aparecer.
      let mensagemDoAlerta = '';
      page.once('dialog', async (dialogo) => {
        mensagemDoAlerta = dialogo.message();
        await dialogo.accept();
      });
      await page.getByTestId('submit-button').click();
      await expect.poll(() => mensagemDoAlerta).toBe('Press OK to proceed!');
    });

    await test.step('10. Verificar a mensagem de sucesso', async () => {
      await expect(page.locator('#contact-page .status.alert-success'))
        .toHaveText('Success! Your details have been submitted successfully.');
      await registrarEvidencia(page, testInfo, 'tc06-mensagem-de-sucesso');
    });

    await test.step("11. Clicar em 'Home' e verificar a página inicial", async () => {
      await page.locator('#form-section').getByRole('link', { name: 'Home' }).click();
      await verificarPaginaInicial(page);
    });
  });
});
