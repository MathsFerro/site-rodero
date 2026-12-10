# 011: Montagem da Home, SEO e revisão final

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Montar a `HomePage` com todas as seções na ordem do design, configurar SEO e fazer a revisão final de responsividade, acessibilidade e performance.

## Design de referência

- Imagem(ns): `references/refsitecompleto1.jpg` e `references/refcompleto2jpg.jpg` (ordem e ritmo das seções).
- Ordem: TopBar → Header → Hero → CtaBanner → Sobre → Serviços → Faixa de chamada → Contato → Footer.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** pages e app
- **Caminho:** `src/pages/HomePage.tsx`, `src/app/App.tsx`, `index.html`
- **Arquivos previstos:** `HomePage.tsx`; `App.tsx` (layout raiz com Header/Footer); `index.html` (meta tags)

## Reutilização

- **Já existe algo parecido?** Não.
- **Componentes/hooks/utils que serão usados:** todas as seções e o layout das tasks 003 a 010.
- **Novos reutilizáveis:** nenhum.

## API (props)

- Não se aplica.

## Dados

- Title, meta description e Open Graph: placeholders (ver `TODO.md`).

## Comportamento e estados

- [ ] Rolagem suave entre seções, com compensação da altura do header sticky (`scroll-margin-top`)
- [ ] Link "Pular para o conteúdo" no topo

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px | Página inteira sem rolagem horizontal |
| 768px | Idem |
| 1024px | Idem |
| 1440px | Idem |

## Acessibilidade

- Um único `h1` (Hero); hierarquia h2/h3 coerente.
- `main` envolvendo as seções; link "Pular para o conteúdo".
- Navegação completa por teclado na página inteira.

## Critérios de aceite

- [x] Todas as seções presentes na ordem definida
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] `lang="pt-BR"`, title, meta description e Open Graph no `index.html`
- [ ] Sem rolagem horizontal em 360, 768, 1024 e 1440px
- [x] Nenhum nome, logo, texto, cor ou imagem dos templates de referência
- [ ] Lighthouse (mobile): Acessibilidade e SEO ≥ 95, Performance ≥ 90
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Outras páginas e roteamento.
- Publicação/hospedagem (ver `TODO.md`).

## Dependências

- `home-page/003` a `home-page/010`

## Notas da implementação

- `App.tsx` monta SkipLink, TopBar, Header, `main` e Footer; `HomePage.tsx` monta as seções.
- `scroll-margin-top` com a altura do header sticky; rolagem suave desligada com movimento reduzido.
- Lighthouse não foi rodado (sem navegador aqui).

**Pendente de validação no navegador:** fidelidade visual, responsividade (360/768/1024/1440), contraste e navegação por teclado (critérios desmarcados acima).
