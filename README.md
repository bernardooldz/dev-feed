# dev-feed

Perfil e timeline de desenvolvedor inspirado na interface do **X (Twitter)**, construído com **Next.js**, **TypeScript** e **Styled-Components**, evoluído a partir da arquitetura de componentes front-end do curso de Next.js Fullstack da Alura.

## Funcionalidades

- **Interface estilo X (Twitter)**: coluna central de `600px`, barra superior sticky com blur, capa 3:1 com avatar sobreposto, botões em pílula e abas interativas (`Trajetória`, `Projetos`, `Stack`, `Sobre`).
- **Integração com a API do GitHub (ISR)**: busca seguidores, repositórios públicos, linguagens, estrelas e datas de atualização via `getStaticProps` com `revalidate: 3600` (e fallback automático caso a API esteja indisponível).
- **Light Mode & Lights Out Dark Mode**: alternância no topo com detecção de `prefers-color-scheme` e persistência em `localStorage`, com acentos em Azul Celeste (`#005CA9` / `#1D9BF0`).
- **Mini Design System próprio** em `src/components/` (`Box`, `Button`, `Icon`, `Image`, `Link`, `Text`) usando `@skynexui/responsive_stylesheet`.

## Tecnologias

- [Next.js](https://nextjs.org/) (Pages Router + ISR)
- [React 18](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- [Styled-Components](https://styled-components.com/)
- [GitHub REST API](https://docs.github.com/en/rest)

## Estrutura do projeto

```text
pages/
├── _app.tsx          # ThemeProvider, GlobalStyle e metadados padrão
├── _document.tsx     # SSR de styled-components, fontes e favicons
├── index.tsx         # Página inicial com getStaticProps (ISR + GitHub API)
└── sobre.tsx         # Página Sobre mim e stack detalhada
src/
├── components/       # Mini Design System (Box, Button, Icon, Image, Link, Text)
├── data/
│   └── profile.ts    # Dados de perfil, projetos em destaque e fallback
├── screens/
│   └── HomeScreen/   # Composição de Background, Menu, Feed e Footer
├── services/
│   └── github.ts     # Cliente tipado da API pública do GitHub
└── theme/            # Tokens Light / Lights Out Dark e ThemeProvider
```

## Como rodar localmente

```bash
# 1. Instalar as dependências
yarn install
# ou: npm install --legacy-peer-deps

# 2. Subir o servidor de desenvolvimento
yarn dev
# ou: npm run dev

# 3. Validar tipagem e build de produção
npm run typecheck
npm run build
```

Acesse [http://localhost:3000](http://localhost:3000).

## Autor

**Bernardo Diniz** — [GitHub](https://github.com/bernardooldz) · [LinkedIn](https://www.linkedin.com/in/bernardo-diniz-/)

---

> Base de arquitetura de componentes originada no curso **Next.js Fullstack** da Alura e expandida com interface inspirada no X, tema escuro Lights Out e dados dinâmicos da API do GitHub.
