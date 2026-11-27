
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


function criarLink(texto, href, classe = '') {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = texto;
  if (classe) a.className = classe;
  return a;
}


function criarBotaoLink(texto, href, classe = 'secundario') {
  return criarLink(texto, href, `botao ${classe}`);
}


function criarBotao(texto, acao, classe = '') {
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.textContent = texto;
  if (classe) botao.className = classe;
  botao.addEventListener('click', acao);
  return botao;
}


function criarCelula(texto, rotulo) {
  const td = document.createElement('td');
  td.textContent = texto;
  td.dataset.rotulo = rotulo;
  return td;
}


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


function mostrarMensagem(elemento, texto) {
  elemento.textContent = texto;
  mostrar(elemento, Boolean(texto));
}
