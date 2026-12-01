const { test, expect } = require('../support/fixtures');
const { abrirPaginaInicial, registrarEvidencia } = require('../support/passos');

// "Jeans" foi escolhido porque o site também busca pela categoria: com "Top", por exemplo,
// aparecem camisetas da categoria "Tops & Shirts" que não têm "Top" no nome.
const TERMO_BUSCA = 'Jeans';

test.describe('TC09 - Search Product', () => {
  test(`Buscar produtos pelo termo "${TERMO_BUSCA}"`, {
    annotation: {
      type: 'Descrição',
      description: 'Pesquisa um produto pelo nome e confere que todos os resultados exibidos têm relação com a busca.',
    },
  }, async ({ page }, testInfo) => {
    await test.step('1-3. Abrir o site e verificar a página inicial', async () => {
      await abrirPaginaInicial(page);
    });

    await test.step("4-5. Clicar em 'Products' e verificar a página ALL PRODUCTS", async () => {
      await page.getByRole('link', { name: 'Products' }).click();
      await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();
      // O botão de busca funciona por script; esperar o "load" garante que o script já foi ligado.
      await page.waitForLoadState('load');
    });

    await test.step('6. Digitar o nome do produto e clicar em buscar', async () => {
      await page.getByPlaceholder('Search Product').fill(TERMO_BUSCA);
      await page.locator('#submit_search').click();
      await expect(page).toHaveURL(new RegExp(`search=${TERMO_BUSCA}`));
    });

    await test.step("7. Verificar 'SEARCHED PRODUCTS'", async () => {
      await expect(page.getByRole('heading', { name: 'Searched Products' })).toBeVisible();
    });

    await test.step('8. Verificar que todos os produtos encontrados têm relação com a busca', async () => {
      const nomes = page.locator('.features_items .productinfo p');
      await expect(nomes.first()).toBeVisible();
      const lista = await nomes.allTextContents();
      expect(lista.length).toBeGreaterThan(0);
      for (const nome of lista) {
        expect(nome.toLowerCase()).toContain(TERMO_BUSCA.toLowerCase());
      }
      await registrarEvidencia(page, testInfo, 'tc09-resultado-da-busca');
    });
  });
});
