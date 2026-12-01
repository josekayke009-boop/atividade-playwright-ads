// Extensão do "test" do Playwright usada por todos os cenários.
// Bloqueia anúncios do site (eles abrem pop-ups e iframes que atrapalham os cliques)
// sem precisar de esperas fixas.
const base = require('@playwright/test');

const DOMINIOS_DE_ANUNCIO = [
  'googlesyndication.com',
  'doubleclick.net',
  'googleadservices.com',
  'adservice.google.com',
  'google-analytics.com',
  'googletagmanager.com',
  'fundingchoicesmessages.google.com',
  'adsbygoogle',
];

const test = base.test.extend({
  page: async ({ page }, use) => {
    await page.route('**/*', (route) => {
      const url = route.request().url();
      if (DOMINIOS_DE_ANUNCIO.some((dominio) => url.includes(dominio))) {
        return route.abort();
      }
      return route.continue();
    });
    await use(page);
  },
});

module.exports = { test, expect: base.expect };
