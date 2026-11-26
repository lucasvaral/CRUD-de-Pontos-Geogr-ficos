// =====================================================================
// lista.js — READ (lista) + filtro + DELETE
// =====================================================================

criarNavbar('lista');

const formBusca = document.getElementById('form-busca');
const campoBusca = document.getElementById('campo-busca');
const elCarregando = document.getElementById('carregando');
const elErro = document.getElementById('erro');
const elVazio = document.getElementById('vazio');
const tabela = document.getElementById('tabela');
const corpoTabela = document.getElementById('corpo-tabela');

// "Estado" da tela: lista completa da API e texto do filtro
let pontos = [];
let filtro = '';

// A API não tem busca: o filtro é feito aqui, no front,
// por nome ou descrição, sem diferenciar maiúsculas de minúsculas.
function pontosFiltrados() {
  const termo = filtro.trim().toLowerCase();
  if (!termo) return pontos;
  return pontos.filter(
    (p) =>
      p.name.toLowerCase().includes(termo) ||
      (p.description || '').toLowerCase().includes(termo)
  );
}

// Desenha a tabela a partir da lista filtrada
function render() {
  const lista = pontosFiltrados();
  corpoTabela.replaceChildren(...lista.map((p) => criarLinhaPonto(p, handleExcluir)));

  mostrar(tabela, lista.length > 0);
  mostrar(elVazio, lista.length === 0);
}

// Busca os dados na API
async function carregar() {
  try {
    mostrar(elCarregando, true);
    mostrarMensagem(elErro, '');
    mostrar(elVazio, false);
    mostrar(tabela, false);

    pontos = await listarPontos();
    render();
  } catch (e) {
    mostrarMensagem(elErro, `Não foi possível carregar os pontos. A API está rodando? (${e.message})`);
  } finally {
    mostrar(elCarregando, false);
  }
}

// DELETE com confirmação; atualiza a lista sem recarregar a página
async function handleExcluir(ponto) {
  if (!confirm(`Excluir "${ponto.name}"?`)) return;
  try {
    await excluirPonto(ponto.id);
    pontos = pontos.filter((p) => p.id !== ponto.id);
    render();
  } catch (e) {
    alert(`Erro ao excluir: ${e.message}`);
  }
}

// Filtro: ao enviar o formulário e também enquanto digita
formBusca.addEventListener('submit', (e) => {
  e.preventDefault();
  filtro = campoBusca.value;
  render();
});
campoBusca.addEventListener('input', () => {
  filtro = campoBusca.value;
  render();
});

carregar();
