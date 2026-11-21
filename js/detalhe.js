//mostra um ponto e exclui

const elMensagem = document.getElementById('mensagem');
const elDetalhe = document.getElementById('detalhe');
const elNome = document.getElementById('nome');
const elDescricao = document.getElementById('descricao');
const elLatitude = document.getElementById('latitude');
const elLongitude = document.getElementById('longitude');
const elId = document.getElementById('id-ponto');
const btnEditar = document.getElementById('btn-editar');
const btnExcluir = document.getElementById('btn-excluir');

//id URL: ponto.html?id=...
const id = lerParametro('id');

function mostrarMensagem(texto) {
  elMensagem.textContent = texto;
  mostrar(elMensagem, true);
}

function preencher(ponto) {
  elNome.textContent = ponto.name;
  elDescricao.textContent = ponto.description || '—';
  elLatitude.textContent = ponto.latitude;
  elLongitude.textContent = ponto.longitude;
  elId.textContent = ponto.id;
  btnEditar.href = `formulario.html?id=${ponto.id}`;

  mostrar(elMensagem, false);
  mostrar(elDetalhe, true);
}

async function carregar() {
  if (!id) {
    mostrarMensagem('Nenhum ponto foi informado.');
    return;
  }

  mostrarMensagem('Carregando...');

  try {
    const ponto = await buscarPonto(id);
    preencher(ponto);
  } catch (erro) {
    mostrarMensagem(`Não foi possível carregar o ponto. (${erro.message})`);
  }
}

async function excluir() {
  if (!confirm(`Excluir "${elNome.textContent}"?`)) return;

  //desabilita para não clicar duas vezes
  btnExcluir.disabled = true;

  try {
    await excluirPonto(id);
    window.location.href = 'index.html';
  } catch (erro) {
    btnExcluir.disabled = false;
    alert(`Erro ao excluir: ${erro.message}`);
  }
}

btnExcluir.addEventListener('click', excluir);

carregar();