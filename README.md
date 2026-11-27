# Atividade React 5 - App Multi-páginas com React Router

**Autor:** Luiz Felipe

Pokédex (catálogo de Pokémon, continuando o tema das atividades anteriores) feita como **SPA (Single Page Application)** com React + Vite + **React Router** + Tailwind CSS. Tem 3 rotas principais (**Home**, **Listagem** e **Detalhes**), uma NavBar fixa e responsiva com link ativo, um Layout padrão com `<Outlet />` e uma rota dinâmica com `useParams`.

## Como rodar

```bash
npm install
npm run dev
```

## Rotas

| URL | Página | O que mostra |
|---|---|---|
| `/` | `Home` | Página inicial com chamada para o catálogo |
| `/pokemons` | `Listagem` | Lista de Pokémon; cada card leva para os detalhes |
| `/item/:id` | `Detalhes` | Detalhes do Pokémon. O `id` vem da URL via `useParams` |
| qualquer outra | `NaoEncontrado` | Página 404 |

## Estrutura

```
src/
├── components/
│   ├── Layout/Layout.jsx   → NavBar + <Outlet /> + Footer (layout padrão)
│   ├── NavBar/NavBar.jsx   → NavBar fixa, responsiva, com NavLink e classe de ativo
│   ├── Footer/Footer.jsx
│   └── Alert/ Badge/ Button/ Card/ Input/  → biblioteca UI das atividades anteriores
├── pages/
│   ├── Home.jsx
│   ├── Listagem.jsx
│   ├── Detalhes.jsx        → useParams para ler o id
│   └── NaoEncontrado.jsx   → rota "*" (404)
├── data/pokemons.js        → dados dos Pokémon
├── App.jsx                 → BrowserRouter, Routes e Route
└── main.jsx
```

## Partes do exercício

### Parte 1 - Instalação e configuração

```bash
npm install react-router-dom
```

No `App.jsx`:

- **`BrowserRouter`** liga o React Router à URL do navegador.
- **`Routes`** olha a URL atual e escolhe qual `Route` combina com ela.
- **`Route`** liga um caminho (`path`) a um componente (`element`).

```jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="pokemons" element={<Listagem />} />
      <Route path="item/:id" element={<Detalhes />} />
      <Route path="*" element={<NaoEncontrado />} />
    </Route>
  </Routes>
</BrowserRouter>
```

### Parte 2 - Páginas, NavBar e Layout

- **Páginas:** `Home`, `Listagem` e `Detalhes`, na pasta `src/pages`.
- **NavBar fixa e responsiva:** usa `fixed top-0`. Em telas médias para cima, os links ficam em linha (`md:flex`). No celular, aparece um botão ☰ que abre e fecha o menu com `useState`.
- **NavLink com classe de ativo:** o `NavLink` passa `{ isActive }` para a função de `className`, e o link da página atual fica destacado em branco:

  ```jsx
  <NavLink to="/pokemons" className={({ isActive }) => (isActive ? 'bg-white text-red-600 ...' : 'text-white ...')}>
  ```

- **Layout com `<Outlet />`:** a NavBar e o Footer ficam no `Layout`, que é a rota pai. O `<Outlet />` é o lugar onde o React Router coloca a página da rota filha. Assim o Header e o Footer não se repetem em cada página.

### Parte 3 - Rota dinâmica com `useParams`

A rota `item/:id` aceita qualquer valor no lugar de `:id`. Na página `Detalhes`:

```jsx
const { id } = useParams();                              // /item/25 → id = "25"
const pokemon = pokemons.find((p) => p.id === Number(id));   // o id da URL é texto
```

O `id` capturado aparece na tela (`useParams() → id = "25"`) junto com os dados do Pokémon. Se o id não existir, por exemplo `/item/99`, aparece um alerta de erro.

### Parte 4 - Reflexão abaixo.

## Reflexão: roteamento tradicional x SPA com React Router

**Qual a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento de uma SPA (Single Page Application) com React Router?**

### Roteamento tradicional (vários arquivos `.html`)

Cada página é um arquivo separado: `index.html`, `pokemons.html`, `detalhes.html`. Ao clicar num link `<a href="pokemons.html">`:

1. O navegador faz uma **nova requisição ao servidor**.
2. O servidor devolve **outro documento HTML inteiro**.
3. O navegador **descarta a página atual** e baixa e processa de novo o HTML, o CSS e o JavaScript.
4. A tela **pisca e recarrega**, e qualquer estado em memória (formulário preenchido, contador, menu aberto) é perdido.

Além disso, partes iguais como o cabeçalho e o rodapé precisam ser **copiadas em todos os arquivos**. Para mostrar o detalhe de cada item, seria preciso um arquivo por item ou uma lógica no servidor.

### SPA com React Router

Existe **um único `index.html`**. O React Router observa a URL e decide qual componente mostrar:

1. Ao clicar num `<Link>` ou `<NavLink>`, o React Router **intercepta o clique** e **não** pede uma nova página ao servidor.
2. Ele muda a URL usando a **History API** do navegador (`history.pushState`), então a barra de endereço, os botões voltar/avançar e os favoritos continuam funcionando.
3. O React **troca só o componente** da rota, que aparece no `<Outlet />`. A NavBar e o Footer continuam na tela, sem recarregar.
4. Não há "piscada", a navegação é instantânea e o **estado é preservado**.

**Rotas dinâmicas** como `/item/:id` resolvem com **um único componente** a exibição de qualquer item: o `useParams` lê o id da URL e a página mostra os dados certos.

### Resumo

| | HTML tradicional | SPA com React Router |
|---|---|---|
| Arquivos | Um `.html` por página | Um `index.html` só |
| Ao navegar | Recarrega a página inteira | Troca só o componente |
| Requisição ao servidor | A cada clique | Só no primeiro carregamento |
| Estado da página | É perdido | É mantido |
| Header/Footer | Repetido em cada arquivo | Escrito uma vez no Layout (`<Outlet />`) |
| Página de detalhe | Um arquivo por item | Uma rota dinâmica (`/item/:id`) |
| Experiência | Pisca a cada troca | Fluida, parecida com um app |

**Cuidados da SPA:** o primeiro carregamento baixa mais JavaScript. Ao publicar o site, o servidor precisa ser configurado para devolver o `index.html` em qualquer URL, senão abrir `/pokemons` direto dá erro 404. E, por padrão, o SEO é mais difícil, já que o conteúdo é montado pelo JavaScript.
