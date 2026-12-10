# 001: Configurar o projeto (Vite + React + TypeScript + Tailwind)

## Status

- [ ] A fazer · [ ] Em andamento · [ ] Em revisão · [x] Concluída

## Descrição

Criar a base do projeto React com as ferramentas definidas no `CLAUDE.md` e a estrutura de pastas do `architecture.md`. Todas as tasks de `home-page` dependem desta.

## Design de referência

- Não se aplica (task de infraestrutura).

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** app (configuração)
- **Caminho:** raiz do projeto e `src/`
- **Arquivos previstos:**
  - `package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html`
  - Configuração do Tailwind e `src/styles/index.css`
  - `eslint.config.js`, `.prettierrc`
  - `src/main.tsx`, `src/app/App.tsx`
  - Pastas vazias da arquitetura: `domain/`, `data/`, `lib/`, `hooks/`, `components/ui/`, `components/layout/`, `sections/`, `pages/`, `assets/`
  - `src/lib/cn.ts`

## Reutilização

- **Já existe algo parecido?** Não.
- **Componentes/hooks/utils que serão usados:** nenhum.
- **Novos utils:** `cn()` (`clsx` + `tailwind-merge`).

## API (props)

- Não se aplica.

## Dados

- Não se aplica.

## Comportamento e estados

- Não se aplica.

## Responsividade

- Não se aplica (os breakpoints padrão do Tailwind são mantidos).

## Acessibilidade

- `index.html` com `lang="pt-BR"`.

## Critérios de aceite

- [x] Vite + React + TypeScript em modo estrito
- [x] Tailwind CSS funcionando
- [x] Alias `@/` apontando para `src/` (Vite e TypeScript)
- [x] ESLint (com regras de React Hooks) e Prettier configurados
- [x] Scripts `dev`, `build`, `preview` e `lint` no `package.json`
- [x] Estrutura de pastas igual à do architecture.md
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Tokens de cor/fonte e componentes de UI (task `home-page/002`).
- Qualquer seção do site.
- Não alterar `docs/`, `CLAUDE.md`, `.claude/` e `references/`.

## Dependências

- Nenhuma.

## Notas da implementação

- Versões instaladas: Vite 8, React 19, TypeScript 6, Tailwind CSS 4, ESLint 10.
- Tailwind v4 não usa `tailwind.config`: os tokens ficam em `@theme` no `src/styles/index.css`.
- React Router não foi instalado: o site é uma página só.
- `npm run format` adicionado (Prettier com plugin do Tailwind).
- `npm run lint` e `npm run build` passam sem erros.
