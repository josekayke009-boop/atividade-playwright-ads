const { test, expect } = require('../support/fixtures');
const { abrirPaginaInicial, registrarEvidencia } = require('../support/passos');

test.describe('TC08 - Verify All Products and product detail page', () => {
  test('Listar todos os produtos e abrir o detalhe do primeiro', {
    annotation: {
      type: 'Descrição',
      description: 'Abre a página de produtos, confere a lista e verifica nome, categoria, preço, ' +
        'disponibilidade, condição e marca no detalhe do primeiro produto.',
    },
  }, async ({ page }, testInfo) => {
    const produtos = page.locator('.features_items .product-image-wrapper');

    await test.step('1-3. Abrir o site e verificar a página inicial', async () => {
      await abrirPaginaInicial(page);
    });

    await test.step("4-5. Clicar em 'Products' e verificar a página ALL PRODUCTS", async () => {
      await page.getByRole('link', { name: 'Products' }).click();
      await expect(page).toHaveURL(/\/products$/);
      await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();
    });

    await test.step('6. Verificar que a lista de produtos está visível', async () => {
      await expect(produtos.first()).toBeVisible();
      expect(await produtos.count()).toBeGreaterThan(0);
      await registrarEvidencia(page, testInfo, 'tc08-lista-de-produtos');
    });

    await test.step("7-8. Clicar em 'View Product' do primeiro produto", async () => {
      await produtos.first().getByRole('link', { name: 'View Product' }).click();
      await expect(page).toHaveURL(/\/product_details\/1$/);
    });

    await test.step('9. Verificar os detalhes do produto', async () => {
      const detalhes = page.locator('.product-information');
      await expect(detalhes.getByRole('heading', { level: 2 })).toHaveText('Blue Top');   // nome
      await expect(detalhes.getByText('Category:')).toContainText('Women > Tops');      // categoria
      await expect(detalhes.getByText(/^Rs\. \d+/)).toBeVisible();                       // preço
      await expect(detalhes.getByText('Availability:')).toBeVisible();                   // disponibilidade
      await expect(detalhes.getByText('Condition:')).toBeVisible();                      // condição
      await expect(detalhes.getByText('Brand:')).toBeVisible();                          // marca
      await expect(detalhes.locator('p').filter({ hasText: 'Brand:' })).toContainText('Polo');
      await registrarEvidencia(page, testInfo, 'tc08-detalhe-do-produto');
    });
  });
});
