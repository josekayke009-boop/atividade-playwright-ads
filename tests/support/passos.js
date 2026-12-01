// Passos repetidos em vários cenários.
const { expect } = require('@playwright/test');

// Passos 1 a 3 de todos os casos: abrir o site e verificar a página inicial.
async function abrirPaginaInicial(page) {
  await page.goto('/');
  await verificarPaginaInicial(page);
}

async function verificarPaginaInicial(page) {
  await expect(page).toHaveURL('https://www.automationexercise.com/');
  await expect(page).toHaveTitle('Automation Exercise');
  await expect(page.locator('#header').getByRole('link', { name: 'Home' })).toHaveCSS('color', 'rgb(255, 165, 0)');
  await expect(page.locator('#slider-carousel')).toBeVisible();
}

// Abre a tela de login/cadastro pelo menu.
async function irParaLogin(page) {
  await page.getByRole('link', { name: 'Signup / Login' }).click();
  await expect(page).toHaveURL(/\/login$/);
}

async function fazerLogin(page, email, senha) {
  await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
  await page.getByTestId('login-email').fill(email);
  await page.getByTestId('login-password').fill(senha);
  await page.getByTestId('login-button').click();
}

async function verificarLogadoComo(page, nome) {
  await expect(page.getByText(`Logged in as ${nome}`)).toBeVisible();
}

// Tira um print da tela no momento de uma verificação importante e anexa ao relatório HTML.
async function registrarEvidencia(page, testInfo, nome) {
  const arquivo = testInfo.outputPath(`evidencia-${nome}.png`);
  await page.screenshot({ path: arquivo });
  await testInfo.attach(`evidência: ${nome}`, { path: arquivo, contentType: 'image/png' });
}

module.exports = {
  abrirPaginaInicial,
  verificarPaginaInicial,
  irParaLogin,
  fazerLogin,
  verificarLogadoComo,
  registrarEvidencia,
};
