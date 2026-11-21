//listagem, filtro e exclusão

const campoFiltro = document.getElementById('filtro');
const elMensagem = document.getElementById('mensagem');
const tabela = document.getElementById('tabela');
const corpoTabela = document.getElementById('corpo-tabela');

//lista completa da API
let pontos = [];

function mostrarMensagem(texto) {
  elMensagem.textContent = texto;
  mostrar(elMensagem, true);
}

//devolve só os pontos que batem com o texto
function filtrarPontos() {
  const termo = campoFiltro.value.trim().toLowerCase();

  return pontos.filter((p) =>
    p.name.toLowerCase().includes(termo) ||
    (p.description || '').toLowerCase().includes(termo)
  );
}

function criarCelula(texto) {
  const td = document.createElement('td');
  td.textContent = texto;
  return td;
}

function criarLinhaPonto(ponto) {
  const tr = document.createElement('tr');

  //nome é um link para a tela de detalhe
  const tdNome = document.createElement('td');
  const link = document.createElement('a');
  link.href = `ponto.html?id=${ponto.id}`;
  link.textContent = ponto.name;
  tdNome.appendChild(link);

  const tdAcoes = document.createElement('td');
  tdAcoes.className = 'acoes';

  const btnVer = document.createElement('a');
  btnVer.href = `ponto.html?id=${ponto.id}`;
  btnVer.className = 'botao secundario';
  btnVer.textContent = 'Ver';

  const btnEditar = document.createElement('a');
  btnEditar.href = `formulario.html?id=${ponto.id}`;
  btnEditar.className = 'botao secundario';
  btnEditar.textContent = 'Editar';

  const btnExcluir = document.createElement('button');
  btnExcluir.className = 'perigo';
  btnExcluir.textContent = 'Excluir';
  btnExcluir.addEventListener('click', () => excluir(ponto.id, ponto.name));

  tdAcoes.append(btnVer, btnEditar, btnExcluir);

  tr.append(
    tdNome,
    criarCelula(ponto.description || '—'),
    criarCelula(ponto.latitude),
    criarCelula(ponto.longitude),
    tdAcoes
  );

  return tr;
}

//desenha de acordo com o filtro
function render() {
  const lista = filtrarPontos();

  corpoTabela.replaceChildren(...lista.map(criarLinhaPonto));

  if (lista.length === 0) {
    mostrar(tabela, false);
    mostrarMensagem('Nenhum ponto encontrado');
  } else {
    mostrar(elMensagem, false);
    mostrar(tabela, true);
  }
}

async function carregar() {
  mostrar(tabela, false);
  mostrarMensagem('Carregando...');

  try {
    pontos = await listarPontos();
    render();
  } catch (erro) {
    mostrarMensagem(`Não foi possível carregar os pontos. A API está rodando? (${erro.message})`);
  }
}

async function excluir(id, nome) {
  if (!confirm(`Excluir "${nome}"?`)) return;

  try {
    await excluirPonto(id);
    // tiro o que já tenho sem buscar tudo de novo
    pontos = pontos.filter((p) => p.id !== id);
    render();
  } catch (erro) {
    alert(`Erro ao excluir: ${erro.message}`);
  }
}

//filtra cada letra digitada
campoFiltro.addEventListener('input', render);

carregar();