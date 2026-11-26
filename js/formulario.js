// =====================================================================
// formulario.js — CREATE e UPDATE na MESMA página.
//   formulario.html        -> modo criação (POST)
//   formulario.html?id=... -> modo edição  (PUT)
// =====================================================================

const id = lerParametro('id');
const editando = Boolean(id);

criarNavbar(editando ? '' : 'novo');

const form = document.getElementById('form-ponto');
const titulo = document.getElementById('titulo');
const elErro = document.getElementById('erro');
const elCarregando = document.getElementById('carregando');
const secaoForm = document.getElementById('secao-form');
const btnSalvar = document.getElementById('btn-salvar');
const textoBotao = editando ? 'Salvar alterações' : 'Cadastrar';

// Preenche os campos usando o atributo "name" de cada input
function preencherFormulario(ponto) {
  for (const campo of ['name', 'description', 'latitude', 'longitude']) {
    form.elements[campo].value = ponto[campo] ?? '';
  }
}

// Converte texto em número. Aceita vírgula ("-28,26"); vazio ou inválido vira NaN.
function textoParaNumero(texto) {
  const limpo = String(texto).trim().replace(',', '.');
  return limpo === '' ? NaN : Number(limpo);
}

// Lê os campos do formulário e devolve o objeto pronto para a API
function lerFormulario() {
  const dados = Object.fromEntries(new FormData(form));
  return {
    name: dados.name.trim(),
    description: dados.description.trim(),
    latitude: textoParaNumero(dados.latitude),
    longitude: textoParaNumero(dados.longitude)
  };
}

// Devolve a mensagem do primeiro problema encontrado, ou '' se estiver tudo certo
function validar(ponto) {
  if (!ponto.name) return 'Informe o nome do ponto.';
  if (ponto.name.length > 100) return 'O nome pode ter no máximo 100 caracteres.';
  if (ponto.description.length > 255) return 'A descrição pode ter no máximo 255 caracteres.';
  if (!Number.isFinite(ponto.latitude)) return 'Informe uma latitude válida (número).';
  if (ponto.latitude < -90 || ponto.latitude > 90) return 'A latitude deve estar entre -90 e 90.';
  if (!Number.isFinite(ponto.longitude)) return 'Informe uma longitude válida (número).';
  if (ponto.longitude < -180 || ponto.longitude > 180) return 'A longitude deve estar entre -180 e 180.';
  return '';
}

async function iniciar() {
  btnSalvar.textContent = textoBotao;

  if (!editando) {
    mostrar(secaoForm, true);
    return;
  }

  titulo.textContent = 'Editar ponto';
  document.title = 'Editar ponto · GeoPoint';
  mostrar(elCarregando, true);
  try {
    preencherFormulario(await buscarPonto(id));
  } catch (e) {
    mostrarMensagem(elErro, e.message);
  } finally {
    mostrar(elCarregando, false);
    mostrar(secaoForm, true);
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (btnSalvar.disabled) return; // já está enviando
  mostrarMensagem(elErro, '');

  const dados = lerFormulario();
  const problema = validar(dados);
  if (problema) {
    mostrarMensagem(elErro, problema);
    return;
  }

  try {
    btnSalvar.disabled = true;
    btnSalvar.textContent = 'Salvando...';
    if (editando) {
      await atualizarPonto(id, dados);   // PUT
    } else {
      await criarPonto(dados);           // POST
    }
    window.location.href = 'index.html';
  } catch (e) {
    mostrarMensagem(elErro, e.message);
    btnSalvar.disabled = false;
    btnSalvar.textContent = textoBotao;
  }
});

iniciar();
