# Trabalho G2 - CRUD de Pontos Geográficos

CRUD em Frontend que consome a GeoPoint API.

## Nomes

- Lucas Varal de Oliveira 1136676
- Nycolas Campos Jungbeck 1139527

Disciplina: Frontend

## Estrutura que usamos

HTML, CSS e JavaScript puro e fetch para falar com a API.

## API

URL base: [https://geopoint-6x4u.onrender.com](http://127.0.0.1:5500/CRUD-de-Pontos-Geogr-ficos-main/index.html)

Recurso: `/api/points`

## Como rodar

1. Conferir se a URL da API responde (está hospedada no Render)
2. Clonar o repositório

   ```bash
   git clone https://github.com/lucasvaral/CRUD-de-Pontos-Geogr-ficos.git
   ```

3. Se a URL da API for outra, altere a constante no começo do arquivo `js/api.js`:

      ```javascript
   const API_URL = 'https://geopoint-6x4u.onrender.com';
   ```

4. Abrir o index.html no navegador (ou pela extensão do VS Code).


## Telas

- Listagem - `index.html` - lista os pontos, filtra pelo nome e exclui
- Cadastro - `formulario.html` - cria um ponto
- Detalhe - `ponto.html?id=...` - mostra todos os campos, com editar, excluir e voltar
- Edição - `formulario.html?id=...` - carrega o ponto e atualiza


## Estrutura

```
index.html
formulario.html
ponto.html
css/style.css
js/api.js
js/componentes.js
js/lista.js
js/formulario.js
js/detalhe.js
prints/
```


## Prints

### Listagem
![Listagem](prints/listagem.png)

### Filtro
![Filtro](prints/filtro.png)

### Cadastro
![Cadastro](prints/cadastro.png)

### Detalhe
![Detalhe](prints/detalhe.png)

### Edição
![Edição](prints/edicao.png)
