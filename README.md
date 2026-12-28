<p align="center">
  <img src="./docs/banner.svg" alt="dev-feed — Perfil e timeline de desenvolvedor inspirado no X" width="100%" />
</p>

<h1 align="center">dev-feed</h1>

<p align="center">
  <strong>Perfil e timeline de desenvolvedor inspirado no X (Twitter).</strong><br />
  Design System próprio, modo Lights Out com acento Azul Celeste, animações com Framer Motion e dados dinâmicos da API do GitHub via ISR.
</p>

<p align="center">
  <a href="https://dev-feed-bernardoldz.vercel.app" target="_blank" rel="noopener noreferrer"><strong>Acessar em produção →</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-12-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-4.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Styled_Components-5-DB7093?style=for-the-badge&logo=styledcomponents&logoColor=white" alt="Styled Components" />
  <img src="https://img.shields.io/badge/Framer_Motion-11-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/GitHub_API-ISR-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub API" />
  <img src="https://img.shields.io/badge/License-MIT-1D9BF0?style=for-the-badge" alt="Licença MIT" />
</p>

---

## Sobre o projeto

O **dev-feed** nasceu da base de arquitetura de componentes front-end do curso de Next.js Fullstack da Alura e foi evoluído para um hub pessoal no formato de timeline do **X (Twitter)**.

- **Layout inspirado no X**: coluna central de `600px`, barra superior fixa com blur, capa 3:1 com avatar sobreposto, botões em pílula e 4 abas interativas (**Trajetória**, **Projetos**, **Stack** e **Sobre**).
- **Integração com a API do GitHub (ISR)**: busca seguidores, repositórios públicos, linguagens, estrelas e datas de atualização via `getStaticProps` com `revalidate: 3600`, timeout de segurança (`5s`) e fallback automático para os dados locais.
- **Light Mode & Lights Out Dark Mode**: alternância no topo com detecção de `prefers-color-scheme`, persistência em `localStorage` e acentos em Azul Celeste (`#005CA9` / `#1D9BF0`).
- **Micro-animações com Framer Motion**: indicador deslizante entre abas (`layoutId`), transições suaves, scroll-reveal nos posts (`whileInView`) e respeito a `prefers-reduced-motion`.
- **SEO & Segurança**: Open Graph, Twitter Card e security headers HTTP configurados em `next.config.js`.

---

## Estrutura do projeto

```text
docs/
└── banner.svg        # Capa do repositório
pages/
├── _app.tsx          # ThemeProvider, MotionConfig, GlobalStyle e Open Graph
├── _document.tsx     # SSR de styled-components, fontes e favicons
├── index.tsx         # Página inicial com getStaticProps (ISR + GitHub API)
└── sobre.tsx         # Rota dedicada Sobre
public/
├── favicon.*         # Ícones vetorial, ICO e apple-touch-icon (b.)
└── posts/            # Fotos reais da trajetória e projetos
src/
├── components/       # Mini Design System (Box, Button, Icon, Image, Link, Text)
├── data/
│   └── profile.ts    # Dados do perfil, trajetória cronológica e projetos em destaque
├── screens/
│   └── HomeScreen/   # Composição de Background, Menu, Feed e Footer
├── services/
│   └── github.ts     # Cliente tipado da API pública do GitHub com timeout
└── theme/            # Tokens Light / Lights Out Dark e ThemeProvider
```

---

## Rodando localmente

```bash
git clone https://github.com/bernardooldz/dev-feed.git
cd dev-feed
npm install
npm run dev        # app em http://localhost:3000
npm run typecheck  # validação TypeScript
npm run build      # build de produção com ISR
```

> O projeto inclui `.npmrc` com `legacy-peer-deps=true` e `engines.node = "22.x"` para garantir instalação e build consistentes em qualquer ambiente (incluindo Vercel).

---

## Autor

<table>
  <tr>
    <td>
      <a href="https://github.com/bernardooldz" target="_blank" rel="noopener noreferrer">
        <img src="https://avatars.githubusercontent.com/u/180605125?v=4" width="68" alt="Bernardo Diniz" />
      </a>
    </td>
    <td>
      <strong>Bernardo Diniz</strong><br />
      Software Engineer · Next.js / TypeScript / Laravel / PHP / AWS<br />
      <a href="https://www.linkedin.com/in/bernardo-diniz-/" target="_blank" rel="noopener noreferrer">LinkedIn</a> · <a href="https://github.com/bernardooldz" target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="https://dev-feed-bernardoldz.vercel.app" target="_blank" rel="noopener noreferrer">dev-feed</a>
    </td>
  </tr>
</table>
