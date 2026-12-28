# TMG Automações

Site institucional e portfólio da **TMG Automações** (`tmgautomacoes.com.br`), desenvolvido em **Angular 22** com arquitetura limpa, pré-renderização estática, acessibilidade WCAG 2.2 AA e publicação na Cloudflare.

## Requisitos

- **Node.js:** `24.15.0+` (ou `22.22.3+`)
- **npm:** `12+`

_(Se usa `nvm` no Windows, rode `nvm use 24.16.0` antes dos comandos abaixo.)_

## Como rodar localmente

```bash
npm ci        # instalação limpa das dependências
npm start     # inicia o servidor local em http://localhost:4200
```

## Como testar e validar qualidade

```bash
npm run format:check   # confere formatação (Prettier)
npm run lint           # confere lint e acessibilidade de templates (ESLint)
npm run typecheck      # confere tipagem TypeScript strict
npm run test           # executa os testes (Vitest)
npm run test:coverage  # executa os testes com relatório de cobertura
npm run build          # gera build de produção com 5 rotas pré-renderizadas
```

Os hooks do **Husky + lint-staged** executam lint, formatação e testes automaticamente no `pre-commit`, e exigem **Conventional Commits** (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`). Todo Pull Request passa pelo **GitHub Actions** (`.github/workflows/ci.yml`).

## Como publicar na Cloudflare

O projeto usa **Cloudflare Workers Static Assets** configurado em `wrangler.jsonc` (diretório `dist/tmg-automacoes/browser` com fallback SPA para a página 404):

```bash
npm run deploy   # roda npm run build && wrangler deploy
```

> **Segurança e DNS:** nunca commite senhas, chaves ou tokens no código (use `.env.example` como referência e variáveis no painel da Cloudflare). Ao gerenciar o domínio `tmgautomacoes.com.br` na Cloudflare, mantenha sempre os 7 registros de e-mail do **Zoho Mail** (`3 MX`, `SPF`, `zoho-verification`, `_dmarc` e `zmail._domainkey`) em modo **DNS only** (nuvem cinza, sem proxy).

## Como trocar a foto do Thiago

1. Salve sua foto em `public/images/thiago.jpg` (proporção recomendada `4:5`, ex.: `680×850`).
2. Abra `src/app/infrastructure/data/site-profile.data.ts` e altere `photoSrc` de `'images/thiago.svg'` para `'images/thiago.jpg'`.

## Como cadastrar um novo projeto

1. Abra `src/app/infrastructure/data/projects.data.ts`.
2. Adicione um novo item ao array `PROJECTS_DATA` seguindo o modelo `Project` (`slug`, `title`, `subtitle`, `summary`, `status`, `statusLabel`, `categoryLabel`, `categories`, `detailRoute`, `ctaLabel`).
3. Atualize as contagens dos filtros em `src/app/presentation/pages/projects/projects.page.ts` e os testes em `projects.page.spec.ts`.
4. Se o projeto tiver página de detalhe própria, registre a nova rota lazy-loaded em `src/app/app.routes.ts` e adicione a URL em `public/sitemap.xml`.

## Arquitetura

- `src/app/domain/` — modelos, portas e regras puras em TypeScript (**zero dependência do Angular**).
- `src/app/application/` — facades com Signals e serviços de aplicação (`ProjectsFacade`, `SeoService`).
- `src/app/infrastructure/` — dados tipados do catálogo, perfil e repositórios concretos.
- `src/app/presentation/` — componentes standalone, layout, cena interativa e páginas com lazy loading.
