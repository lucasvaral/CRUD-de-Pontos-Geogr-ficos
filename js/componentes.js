// =====================================================================
// componentes.js — pedaços de tela reutilizáveis (equivalem aos
// componentes do React). Cada função monta um elemento e o devolve.
// Carregue DEPOIS do api.js e ANTES do script da página.
// =====================================================================

// Navbar: desenha o menu dentro de <header id="navbar">.
// `ativa` diz qual link fica destacado: 'lista' ou 'novo'.
function criarNavbar(ativa) {
  const logo = document.createElement('span');
  logo.className = 'logo';
  logo.textContent = '📍 GeoPoint';

  const nav = document.createElement('nav');
  nav.append(
    criarLink('Pontos', 'index.html', ativa === 'lista' ? 'active' : ''),
    criarLink('Novo ponto', 'formulario.html', ativa === 'novo' ? 'active' : '')
  );

  document.getElementById('navbar').replaceChildren(logo, nav);
}

// Link (<a>) com texto, destino e classe opcional
function criarLink(texto, href, classe = '') {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = texto;
  if (classe) a.className = classe;
  return a;
}

// Link com aparência de botão
function criarBotaoLink(texto, href, classe = 'secundario') {
  return criarLink(texto, href, `botao ${classe}`);
}

// Botão que executa uma ação ao ser clicado
function criarBotao(texto, acao, classe = '') {
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.textContent = texto;
  if (classe) botao.className = classe;
  botao.addEventListener('click', acao);
  return botao;
}

// Célula da tabela. `rotulo` aparece como título no layout de celular.
// textContent (e não innerHTML) para dados vindos da API.
function criarCelula(texto, rotulo) {
  const td = document.createElement('td');
  td.textContent = texto;
  td.dataset.rotulo = rotulo;
  return td;
}

// Linha completa da tabela: dados do ponto + botões Ver, Editar e Excluir
function criarLinhaPonto(ponto, aoExcluir) {
  const tr = document.createElement('tr');

  const tdNome = criarCelula('', 'Nome');
  tdNome.appendChild(criarLink(ponto.name, `ponto.html?id=${ponto.id}`));

  const tdAcoes = document.createElement('td');
  tdAcoes.className = 'acoes';
  tdAcoes.dataset.rotulo = 'Ações';
  tdAcoes.append(
    criarBotaoLink('Ver', `ponto.html?id=${ponto.id}`),
    criarBotaoLink('Editar', `formulario.html?id=${ponto.id}`),
    criarBotao('Excluir', () => aoExcluir(ponto), 'perigo')
  );

  tr.append(
    tdNome,
    criarCelula(ponto.description || '—', 'Descrição'),
    criarCelula(ponto.latitude, 'Latitude'),
    criarCelula(ponto.longitude, 'Longitude'),
    tdAcoes
  );
  return tr;
}

// Mensagem (erro, aviso, carregando): escreve o texto e mostra/esconde.
// Passe texto vazio para esconder.
function mostrarMensagem(elemento, texto) {
  elemento.textContent = texto;
  mostrar(elemento, Boolean(texto));
}
