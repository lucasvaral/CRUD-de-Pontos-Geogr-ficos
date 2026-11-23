const form = document.getElementById("form-ponto");
const elTitulo = document.getElementById("titulo");
const elMensagem = document.getElementById("mensagem");
const campoNome = document.getElementById("nome");
const campoDescricao = document.getElementById("descricao");
const campoLatitude = document.getElementById("latitude");
const campoLongitude = document.getElementById("longitude");
const btnSalvar = document.getElementById("btn-salvar");
const id = lerParametro("id");
const editando = Boolean(id);

function preencher(ponto) {
  campoNome.value = ponto.name;
  campoDescricao.value = ponto.description || "";
  campoLatitude.value = ponto.latitude;
  campoLongitude.value = ponto.longitude;
}
function textoParaNumero(texto) {
  const limpo = texto.trim().replace(",", ".");
  return limpo === "" ? NaN : Number(limpo);
}

function lerFormulario() {
  return {
    name: campoNome.value.trim(),
    description: campoDescricao.value.trim(),
    latitude: textoParaNumero(campoLatitude.value),
    longitude: textoParaNumero(campoLongitude.value),
  };
}
function validar(ponto) {
  if (ponto.name === "") {
    return { campo: campoNome, texto: "O nome é obrigatório." };
  }
  if (ponto.name.length > 100) {
    return {
      campo: campoNome,
      texto: "O nome deve ter no máximo 100 caracteres.",
    };
  }
  if (ponto.description.length > 255) {
    return {
      campo: campoDescricao,
      texto: "A descrição deve ter no máximo 255 caracteres.",
    };
  }
  if (!Number.isFinite(ponto.latitude)) {
    return {
      campo: campoLatitude,
      texto: "Informe a latitude como número (ex.: -28.2825).",
    };
  }
  if (ponto.latitude < -90 || ponto.latitude > 90) {
    return {
      campo: campoLatitude,
      texto: "A latitude deve estar entre -90 e 90.",
    };
  }
  if (!Number.isFinite(ponto.longitude)) {
    return {
      campo: campoLongitude,
      texto: "Informe a longitude como número (ex.: -52.7869).",
    };
  }
  if (ponto.longitude < -180 || ponto.longitude > 180) {
    return {
      campo: campoLongitude,
      texto: "A longitude deve estar entre -180 e 180.",
    };
  }
  return null;
}
async function salvar(evento) {
  evento.preventDefault();

  if (btnSalvar.disabled) return;

  const ponto = lerFormulario();
  const erro = validar(ponto);

  if (erro) {
    mostrarMensagem(erro.texto);
    erro.campo.focus();
    return;
  }

  mostrar(elMensagem, false);
  btnSalvar.disabled = true;
  btnSalvar.textContent = "Salvando...";

  try {
    if (editando) {
      await atualizarPonto(id, ponto);
    } else {
      await criarPonto(ponto);
    }
    window.location.href = "index.html";
  } catch (erroApi) {
    btnSalvar.disabled = false;
    btnSalvar.textContent = "Salvar";
    mostrarMensagem(`Não foi possível salvar o ponto. (${erroApi.message})`);
  }
}
async function carregar() {
  elTitulo.textContent = "Editar ponto";
  document.title = "Editar ponto";
  mostrar(form, false);
  mostrarMensagem("Carregando...");

  try {
    const ponto = await buscarPonto(id);
    preencher(ponto);
    mostrar(elMensagem, false);
    mostrar(form, true);
  } catch (erro) {
    mostrarMensagem(`Não foi possível carregar o ponto. (${erro.message})`);
  }
}

form.addEventListener("submit", salvar);

if (editando) {
  carregar();
}
