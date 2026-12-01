# Atividade prática: Automação de Testes com Playwright

**Disciplina:** Teste e Qualidade de Software, Análise e Desenvolvimento de Sistemas (ADS)
**Tecnologia:** JavaScript + Playwright Test
**Site testado:** [Automation Exercise](https://www.automationexercise.com), [lista oficial de casos de teste](https://www.automationexercise.com/test_cases)

### Equipe

- José Kaike Gomes dos Santos
- João Manoel da Silva Oliveira

---

## Resultado

**10 de 10 casos de teste aprovados.** Os prints e o relatório HTML estão na pasta [`evidencias/`](evidencias/), e o resumo por cenário está em [`evidencias/RELATORIO.md`](evidencias/RELATORIO.md).

| Caso | Cenário | Arquivo | Resultado |
|---|---|---|---|
| TC01 | Register User | [`tests/autenticacao/tc01-registrar-usuario.spec.js`](tests/autenticacao/tc01-registrar-usuario.spec.js) | ✅ Aprovado |
| TC02 | Login User with correct email and password | [`tests/autenticacao/tc02-login-correto.spec.js`](tests/autenticacao/tc02-login-correto.spec.js) | ✅ Aprovado |
| TC03 | Login User with incorrect email and password | [`tests/autenticacao/tc03-login-incorreto.spec.js`](tests/autenticacao/tc03-login-incorreto.spec.js) | ✅ Aprovado |
| TC04 | Logout User | [`tests/autenticacao/tc04-logout.spec.js`](tests/autenticacao/tc04-logout.spec.js) | ✅ Aprovado |
| TC05 | Register User with existing email | [`tests/autenticacao/tc05-email-existente.spec.js`](tests/autenticacao/tc05-email-existente.spec.js) | ✅ Aprovado |
| TC06 | Contact Us Form | [`tests/paginas/tc06-formulario-contato.spec.js`](tests/paginas/tc06-formulario-contato.spec.js) | ✅ Aprovado |
| TC07 | Verify Test Cases Page | [`tests/paginas/tc07-pagina-test-cases.spec.js`](tests/paginas/tc07-pagina-test-cases.spec.js) | ✅ Aprovado |
| TC08 | Verify All Products and product detail page | [`tests/produtos/tc08-produtos-e-detalhes.spec.js`](tests/produtos/tc08-produtos-e-detalhes.spec.js) | ✅ Aprovado |
| TC09 | Search Product | [`tests/produtos/tc09-buscar-produto.spec.js`](tests/produtos/tc09-buscar-produto.spec.js) | ✅ Aprovado |
| TC10 | Verify Subscription in home page | [`tests/paginas/tc10-inscricao-home.spec.js`](tests/paginas/tc10-inscricao-home.spec.js) | ✅ Aprovado |

![Execução no terminal](evidencias/01-terminal-execucao.png)

---

## Pré-requisitos

- [Node.js](https://nodejs.org/pt-br) versão LTS (o projeto foi executado com o Node 24)
- [Git](https://git-scm.com/downloads)
- [VS Code](https://code.visualstudio.com/) com a extensão **Playwright Test for VSCode** (opcional, para rodar pelo editor)

Para conferir as instalações:

```bash
node -v
npm -v
git --version
```

## Instalação

```bash
git clone https://github.com/josekayke009-boop/atividade-playwright-ads.git
cd atividade-playwright-ads
npm install
npx playwright install chromium
```

## Como executar

| Comando | O que faz |
|---|---|
| `npx playwright test` ou `npm test` | Executa os 10 testes (sem abrir o navegador) |
| `npx playwright test --headed` ou `npm run test:headed` | Executa mostrando o navegador |
| `npx playwright test --ui` ou `npm run test:ui` | Abre a interface visual do Playwright |
| `npx playwright test --debug` | Executa em modo de depuração, passo a passo |
| `npx playwright test tc06` | Executa só um cenário (pelo nome do arquivo) |
| `npx playwright test --grep "Login"` | Executa os testes cujo título contém "Login" |
| `npx playwright show-report` ou `npm run report` | Abre o relatório HTML da última execução |
| `npx playwright show-report evidencias/relatorio-html` | Abre o relatório HTML entregue como evidência |

## Estrutura do projeto

```
atividade-playwright-ads/
├── tests/
│   ├── autenticacao/              # cadastro, login e logout (TC01 a TC05)
│   ├── paginas/                   # contato, página Test Cases e inscrição (TC06, TC07, TC10)
│   ├── produtos/                  # produtos e busca (TC08, TC09)
│   └── support/
│       ├── fixtures.js            # "test" do projeto: bloqueia anúncios do site
│       ├── dados.js               # gera dados fictícios únicos a cada execução
│       ├── conta-api.js           # cria/exclui contas de teste pela API do site
│       └── passos.js              # passos repetidos (abrir site, login, prints de evidência)
├── fixtures/
│   └── arquivo-upload.txt         # arquivo enviado no formulário do TC06
├── evidencias/
│   ├── RELATORIO.md               # resultado de cada cenário com prints
│   ├── prints/                    # prints tirados nos momentos de verificação
│   ├── relatorio-html/            # relatório HTML gerado pelo Playwright
│   └── resultado-execucao.txt     # saída do terminal da execução
├── playwright.config.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Como os testes foram feitos

**Título e descrição.** Cada arquivo tem um `test.describe` com o nome oficial do caso (ex.: `TC01 - Register User`), e cada teste tem uma descrição em português (`annotation` do tipo "Descrição", que aparece no relatório HTML). Os passos oficiais do site viraram `test.step`, numerados igual à especificação. Por isso o relatório mostra passo a passo o que passou.

**Locators.** Foram usados os locators recomendados pelo Playwright:

- `getByRole()` para links, títulos e botões (`Signup / Login`, `Delete Account`, `Logout`, `All Products`...);
- `getByTestId()` para os campos marcados com `data-qa` pelo site. No `playwright.config.js` foi configurado `testIdAttribute: 'data-qa'`;
- `getByLabel()` para as caixas de seleção e o título (Mr.);
- `getByPlaceholder()` para os campos de busca e de inscrição;
- `getByText()` para mensagens;
- `locator()` com CSS só onde o site não oferece outra forma (ex.: `#submit_search`, `input[name="upload_file"]`).

**Assertions.** Usamos `toBeVisible`, `toBeHidden`, `toHaveText`, `toContainText`, `toHaveValue`, `toBeChecked`, `toHaveURL`, `toHaveTitle`, `toHaveCSS` e `toBeInViewport`, além de verificações de lista (no TC09, todos os produtos encontrados precisam ter o termo buscado no nome).

**Sem esperas fixas.** Nenhum teste usa `waitForTimeout()`. As verificações esperam sozinhas (auto-waiting). Em dois pontos o site só liga o botão depois que todos os scripts carregam (formulário de contato e busca), então os testes esperam o evento `load` da página com `waitForLoadState('load')`.

**Podem ser executados de novo.**
- Cada execução gera um e-mail novo (`aluno.ads.<número>@teste.com.br`), então nunca dá conflito de "e-mail já cadastrado".
- Os cenários que precisam de uma conta já existente (TC02, TC04 e TC05) criam a própria conta pela [API pública do site](https://www.automationexercise.com/api_list) antes do teste e a excluem depois (`beforeEach`/`afterEach`).
- O TC01 também exclui a conta no final; se ele falhar no meio, o `afterEach` remove a conta pela API.

**Anúncios.** O Automation Exercise mostra anúncios do Google que às vezes cobrem a tela. O arquivo [`tests/support/fixtures.js`](tests/support/fixtures.js) bloqueia esses endereços com `page.route()`, então eles não atrapalham os cliques.

**Evidências.** A configuração tira print ao final de todos os testes (`screenshot: 'on'`), e os testes também tiram prints nos momentos importantes (ex.: "ACCOUNT CREATED!", mensagem de erro, mensagem de sucesso). Quando um teste falha, ficam salvos o vídeo e o trace (`retain-on-failure`).

## Dados de teste

Todos os dados são fictícios: nome "Aluno ADS", endereço "Rua das Flores, 100", empresa "Faculdade ADS" etc. (veja [`tests/support/dados.js`](tests/support/dados.js)). No TC06 é anexado o arquivo [`fixtures/arquivo-upload.txt`](fixtures/arquivo-upload.txt).
