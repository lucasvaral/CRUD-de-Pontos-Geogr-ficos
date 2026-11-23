//todas as chamadas para a GeoPoint API

const API_URL = 'http://localhost:8080';

async function requisicao(caminho, opcoes = {}) {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opcoes
  });

  //verifico o ok
  if (!resposta.ok) {
    const texto = await resposta.text().catch(() => '');
    throw new Error(texto || `Erro ${resposta.status}`);
  }

  // DELETE retorna 204, não pode chamar .json()
  if (resposta.status === 204) return null;
  return resposta.json();
}

const listarPontos = () => requisicao('/api/points');

const buscarPonto = (id) => requisicao(`/api/points/${id}`);

const criarPonto = (ponto) =>
  requisicao('/api/points', { method: 'POST', body: JSON.stringify(ponto) });

const atualizarPonto = (id, ponto) =>
  requisicao(`/api/points/${id}`, { method: 'PUT', body: JSON.stringify(ponto) });

const excluirPonto = (id) =>
  requisicao(`/api/points/${id}`, { method: 'DELETE' });

// ---------- funções de apoio para as páginas ----------

// lê o id da URL
function lerParametro(nome) {
  return new URLSearchParams(window.location.search).get(nome);
}

// mostra ou esconde um elemento
function mostrar(elemento, visivel) {
  elemento.classList.toggle('escondido', !visivel);
}

function mostrarMensagem(texto) {
  const elemento = document.getElementById('mensagem');
  elemento.textContent = texto;
  mostrar(elemento, true);
}