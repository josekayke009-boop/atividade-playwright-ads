// Dados fictícios para os testes.
// Cada execução gera um e-mail diferente, assim os testes podem ser executados
// quantas vezes for preciso sem conflito de "e-mail já cadastrado".

function sufixoUnico() {
  return `${Date.now()}${Math.floor(Math.random() * 10000)}`;
}

function novoUsuario() {
  const id = sufixoUnico();
  return {
    nome: `Aluno ADS ${id.slice(-5)}`,
    email: `aluno.ads.${id}@teste.com.br`,
    senha: `Senha@${id.slice(-6)}`,
    titulo: 'Mr',
    dia: '15',
    mes: 'May',
    mesNumero: '5',
    ano: '2000',
    primeiroNome: 'Aluno',
    sobrenome: 'Teste',
    empresa: 'Faculdade ADS',
    endereco: 'Rua das Flores, 100',
    endereco2: 'Bloco B, Apto 12',
    pais: 'Canada',
    estado: 'Ontario',
    cidade: 'Toronto',
    cep: 'M5V 2T6',
    celular: '+1 416 555 0199',
  };
}

module.exports = { novoUsuario, sufixoUnico };
