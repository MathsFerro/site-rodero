# 008: Faixa de chamada (CallToAction)

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Faixa de largura total com imagem de fundo e overlay escuro, chamada forte (ex.: "Notebook lento ou travando? A gente resolve.") e botão para o WhatsApp.

## Design de referência

- Imagem(ns): `references/refsitecompleto1.jpg` (faixa "Want to repair your smartphone?") e `references/refcompleto2jpg.jpg` (faixa "About" com fundo escuro e texto centralizado).
- Observações: overlay `ink`; botão `accent`; texto centralizado.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** sections
- **Caminho:** `src/sections/CallToAction/`
- **Arquivos previstos:** `CallToAction.tsx`, `index.ts`; `src/data/callToAction.ts`

## Reutilização

- **Já existe algo parecido?** Sim, `CtaBanner` (005). Layout diferente; compartilham o tipo `CallToAction`, `Button` e `buildWhatsAppLink`.
- **Componentes/hooks/utils que serão usados:** `Section` (`tone="dark"`), `Container`, `SectionTitle` (`tone="light"`), `Button`.
- **Novos reutilizáveis:** nenhum.

## API (props)

- Sem props: a seção lê `src/data/callToAction.ts`.

## Dados

- **Tipos:** `CallToAction` (mesmo da task 005) + `image`, `imageAlt`
- **Conteúdo:** `src/data/callToAction.ts`; imagem de fundo: placeholder (ver `TODO.md`).

## Comportamento e estados

- [ ] Hover / foco no botão
- [ ] Imagem de fundo com `loading="lazy"`

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px | Padding vertical menor; título menor |
| 768px | Texto centralizado com largura máxima |
| 1024px | Padding vertical maior |
| 1440px | Igual, dentro do `Container` |

## Acessibilidade

- `section aria-labelledby`.
- Contraste AA do texto sobre o overlay.
- Imagem de fundo decorativa (`alt=""`).

## Critérios de aceite

- [ ] Fiel à estrutura das referências, com a paleta da task 002
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] Reutiliza o tipo `CallToAction` e `buildWhatsAppLink`
- [ ] Responsivo em 360, 768, 1024 e 1440px
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Efeito parallax.

## Dependências

- `home-page/002-design-system-e-componentes-base`
- `home-page/005-faixa-de-orcamento`

## Notas da implementação

> **Substituída** pelo bloco de orçamento (`sections/QuoteSection`) na revisão de layout baseada em `references/refsitecompleto3.jpg`. O componente desta task foi removido.

- Sem imagem de fundo: gradientes radiais com os tokens `primary`/`primary-dark` sobre `ink`.

**Pendente de validação no navegador:** fidelidade visual, responsividade (360/768/1024/1440), contraste e navegação por teclado (critérios desmarcados acima).
