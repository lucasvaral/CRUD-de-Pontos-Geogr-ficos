criarNavbar('lista');

const formBusca = document.getElementById('form-busca');
const campoBusca = document.getElementById('campo-busca');
const elCarregando = document.getElementById('carregando');
const elErro = document.getElementById('erro');
const elVazio = document.getElementById('vazio');
const tabela = document.getElementById('tabela');
const corpoTabela = document.getElementById('corpo-tabela');


let pontos = [];
let filtro = '';


function pontosFiltrados() {
  const termo = filtro.trim().toLowerCase();
  if (!termo) return pontos;
  return pontos.filter(
    (p) =>
      p.name.toLowerCase().includes(termo) ||
      (p.description || '').toLowerCase().includes(termo)
  );
}


function render() {
  const lista = pontosFiltrados();
  corpoTabela.replaceChildren(...lista.map((p) => criarLinhaPonto(p, handleExcluir)));

  mostrar(tabela, lista.length > 0);
  mostrar(elVazio, lista.length === 0);
}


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
