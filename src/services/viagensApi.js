import { API_URL } from '../config';

// Função base para falar com a API: monta a URL, envia JSON e trata os erros
async function requisicao(caminho, opcoes = {}) {
  let resposta;

  try {
    resposta = await fetch(API_URL + caminho, {
      headers: { 'Content-Type': 'application/json' },
      ...opcoes,
    });
  } catch (e) {
    // Cai aqui quando o celular não consegue chegar no computador
    throw new Error('Não foi possível conectar à API. Confira se ela está rodando e se o IP em src/config.js está certo.');
  }

  const dados = await resposta.json();

  // A API devolve { erro: '...' } quando algo dá errado (status 400, 404, 500)
  if (!resposta.ok) {
    throw new Error(dados.erro || 'Erro ' + resposta.status);
  }

  return dados;
}

// READ: lista todas as viagens
export function listarViagens() {
  return requisicao('/viagens');
}

// CREATE: cadastra uma viagem
export function criarViagem(viagem) {
  return requisicao('/viagens', {
    method: 'POST',
    body: JSON.stringify(viagem),
  });
}

// UPDATE: edita uma viagem pelo id
export function atualizarViagem(id, viagem) {
  return requisicao('/viagens/' + id, {
    method: 'PUT',
    body: JSON.stringify(viagem),
  });
}

// DELETE: exclui uma viagem pelo id
export function excluirViagem(id) {
  return requisicao('/viagens/' + id, { method: 'DELETE' });
}
