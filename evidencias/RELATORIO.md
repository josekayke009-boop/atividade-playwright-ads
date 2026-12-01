# Relatório de execução

**Data da execução:** 01/12/2026
**Comando:** `npx playwright test`
**Navegador:** Chromium (Desktop Chrome), Playwright 1.65.1, Node.js 24
**Resultado:** ✅ **10 aprovados, 0 falhas** (tempo total: 32,7 s)

| Caso | Cenário | Resultado | Tempo |
|---|---|---|---|
| TC01 | Register User | ✅ Aprovado | 12,6 s |
| TC02 | Login User with correct email and password | ✅ Aprovado | 9,9 s |
| TC03 | Login User with incorrect email and password | ✅ Aprovado | 6,9 s |
| TC04 | Logout User | ✅ Aprovado | 12,2 s |
| TC05 | Register User with existing email | ✅ Aprovado | 8,9 s |
| TC06 | Contact Us Form | ✅ Aprovado | 10,1 s |
| TC07 | Verify Test Cases Page | ✅ Aprovado | 4,1 s |
| TC08 | Verify All Products and product detail page | ✅ Aprovado | 6,3 s |
| TC09 | Search Product | ✅ Aprovado | 8,5 s |
| TC10 | Verify Subscription in home page | ✅ Aprovado | 7,7 s |

Arquivos desta pasta:

- [`relatorio-html/`](relatorio-html/): relatório HTML do Playwright. Para abrir: `npx playwright show-report evidencias/relatorio-html`. Dentro dele cada teste mostra os passos, a descrição e os prints.
- [`resultado-execucao.txt`](resultado-execucao.txt): saída completa do terminal.
- [`prints/`](prints/): prints tirados no momento de cada verificação.

## Terminal

![Execução no terminal](01-terminal-execucao.png)

## Relatório HTML

![Relatório HTML: 10 aprovados](02-relatorio-html.png)

Detalhe do TC01 no relatório, com a descrição e os passos oficiais:

![Detalhe do TC01](03-relatorio-detalhe-tc01.png)

---

## Prints por cenário

### TC01 - Register User ✅
Conta criada ("ACCOUNT CREATED!") e depois excluída ("ACCOUNT DELETED!").

![TC01 conta criada](prints/tc01-conta-criada.png)
![TC01 conta excluída](prints/tc01-conta-excluida.png)

### TC02 - Login User with correct email and password ✅
"Logged in as" visível após o login e conta excluída.

![TC02 logado](prints/tc02-logado.png)
![TC02 conta excluída](prints/tc02-conta-excluida.png)

### TC03 - Login User with incorrect email and password ✅
Mensagem "Your email or password is incorrect!".

![TC03 erro de login](prints/tc03-erro-de-login.png)

### TC04 - Logout User ✅
Usuário logado e, depois do Logout, de volta à página de login.

![TC04 logado](prints/tc04-logado.png)
![TC04 após logout](prints/tc04-apos-logout.png)

### TC05 - Register User with existing email ✅
Mensagem "Email Address already exist!".

![TC05 e-mail existente](prints/tc05-erro-email-existente.png)

### TC06 - Contact Us Form ✅
Formulário enviado com arquivo anexado e mensagem de sucesso.

![TC06 sucesso](prints/tc06-mensagem-de-sucesso.png)

### TC07 - Verify Test Cases Page ✅
Página Test Cases aberta pelo menu.

![TC07 página Test Cases](prints/tc07-pagina-test-cases.png)

### TC08 - Verify All Products and product detail page ✅
Lista de produtos e detalhe do primeiro produto (nome, categoria, preço, disponibilidade, condição e marca).

![TC08 lista](prints/tc08-lista-de-produtos.png)
![TC08 detalhe](prints/tc08-detalhe-do-produto.png)

### TC09 - Search Product ✅
Busca por "Jeans": "SEARCHED PRODUCTS" e todos os resultados com "Jeans" no nome.

![TC09 busca](prints/tc09-resultado-da-busca.png)

### TC10 - Verify Subscription in home page ✅
Mensagem "You have been successfully subscribed!" no rodapé.

![TC10 inscrição](prints/tc10-inscricao-confirmada.png)

---

## Problemas encontrados durante o desenvolvimento

| Problema | Causa | Solução |
|---|---|---|
| TC06 não mostrava a mensagem de sucesso | O botão Submit era clicado antes de o site ligar o script do formulário (ele só liga depois que todos os scripts da página carregam) | Esperar o evento `load` da página antes de enviar (`waitForLoadState('load')`), sem tempo fixo |
| TC09 com o termo "Top" falhava | A busca do site também procura pela categoria: "Top" trazia camisetas da categoria "Tops & Shirts" sem "Top" no nome | Trocar o termo para "Jeans", em que todos os resultados têm o termo no nome |
| TC09 às vezes não buscava | Mesmo caso do TC06: o botão de busca depende de script | `waitForLoadState('load')` antes da busca |
| Criação de conta pela API falhou uma vez | O site de treino às vezes devolve uma página HTML em vez de JSON | A criação da conta usa `expect().toPass()`, que repete a chamada automaticamente até dar certo |
| Anúncios cobrindo a página | Anúncios do Google no site | Bloqueio dos domínios de anúncio com `page.route()` em `tests/support/fixtures.js` |
