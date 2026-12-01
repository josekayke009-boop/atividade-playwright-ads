// Preparação e limpeza de contas usando a API pública do Automation Exercise
// (https://www.automationexercise.com/api_list).
// Usada nos cenários que precisam de uma conta JÁ existente (TC02, TC04 e TC05),
// para que cada execução crie a própria conta e a remova no final.

const { expect } = require('@playwright/test');

const API = 'https://www.automationexercise.com/api';

// O site de treino às vezes responde com uma página HTML em vez de JSON.
// expect().toPass() repete a criação automaticamente até dar certo (sem espera fixa).
async function criarConta(request, usuario) {
  await expect(async () => {
    const corpo = await enviarCadastro(request, usuario);
    // 201 = conta criada; "already exists" = uma tentativa anterior já criou a conta.
    expect(corpo.responseCode === 201 || /already exist/i.test(corpo.message || ''),
      `Não foi possível criar a conta de teste: ${JSON.stringify(corpo)}`).toBe(true);
  }).toPass({ timeout: 30_000 });
}

async function enviarCadastro(request, usuario) {
  const resposta = await request.post(`${API}/createAccount`, {
    form: {
      name: usuario.nome,
      email: usuario.email,
      password: usuario.senha,
      title: usuario.titulo,
      birth_date: usuario.dia,
      birth_month: usuario.mesNumero,
      birth_year: usuario.ano,
      firstname: usuario.primeiroNome,
      lastname: usuario.sobrenome,
      company: usuario.empresa,
      address1: usuario.endereco,
      address2: usuario.endereco2,
      country: usuario.pais,
      zipcode: usuario.cep,
      state: usuario.estado,
      city: usuario.cidade,
      mobile_number: usuario.celular,
    },
  });
  const texto = await resposta.text();
  try {
    return JSON.parse(texto);
  } catch {
    return { responseCode: resposta.status(), message: 'Resposta sem JSON (site instável)' };
  }
}

// Remove a conta se ela ainda existir (o próprio teste pode já ter excluído).
async function excluirConta(request, usuario) {
  await request.delete(`${API}/deleteAccount`, {
    form: { email: usuario.email, password: usuario.senha },
  });
}

module.exports = { criarConta, excluirConta };
