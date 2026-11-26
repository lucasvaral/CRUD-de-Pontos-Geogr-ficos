// =====================================================================
// api.js — toda conversa com o backend fica concentrada aqui.
// As páginas só chamam estas funções, sem saber detalhes de fetch/URL.
// =====================================================================
const API_URL = 'http://localhost:8080';

async function requisicao(caminho, opcoes = {}) {
  const resposta = await fetch(`${API_URL}${caminho}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opcoes
  });

  // fetch NÃO lança erro em 404/400/500 -> precisamos verificar resposta.ok
  // A API GeoPoint devolve o erro como TEXTO simples (não JSON).
  if (!resposta.ok) {
    const texto = await resposta.text().catch(() => '');
    throw new Error(texto || `Erro ${resposta.status}`);
  }

  // DELETE devolve 204 (sem corpo)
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

// ---------- Utilitários usados pelas páginas ----------

// Lê um parâmetro da URL. Ex.: ponto.html?id=abc -> lerParametro('id') === 'abc'
function lerParametro(nome) {
  return new URLSearchParams(window.location.search).get(nome);
}

// Mostra ou esconde um elemento (substitui a renderização condicional do JSX)
function mostrar(elemento, visivel) {
  elemento.classList.toggle('escondido', !visivel);
}
