# 006: Seção Sobre ("Como podemos ajudar")

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Apresenta a Rodero: título, texto curto, lista de diferenciais com ícone (ex.: diagnóstico preciso, orçamento sem compromisso, garantia, atendimento rápido), botão e uma imagem ao lado.

## Design de referência

- Imagem(ns): `references/refsitecompleto1.jpg` ("About us / How can we help" com lista de itens com ícone e imagem à direita).
- Observações: fundo branco; ícones em `primary`.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** sections (+ components)
- **Caminho:** `src/sections/About/`
- **Arquivos previstos:** `About.tsx`, `index.ts`; `src/components/FeatureItem/`; `src/domain/feature.ts`; `src/data/about.ts`

## Reutilização

- **Já existe algo parecido?** Não.
- **Componentes/hooks/utils que serão usados:** `Section`, `Container`, `SectionTitle`, `Button`, `IconCircle`.
- **Novos reutilizáveis:** `FeatureItem` (ícone + texto), também usável em outras seções.

## API (props)

```ts
type FeatureItemProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
};
```

## Dados

- **Tipos:** `Feature { id; icon; title; description? }`
- **Conteúdo:** `src/data/about.ts` (título, texto, diferenciais, imagem). Texto e foto: placeholders (ver `TODO.md`).

## Comportamento e estados

- [ ] Hover / foco no botão
- [ ] Imagem com `loading="lazy"`

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px | Texto, lista em 1 coluna, imagem abaixo |
| 768px | Lista de diferenciais em 2 colunas |
| 1024px | 2 colunas: texto à esquerda, imagem à direita |
| 1440px | Igual, dentro do `Container` |

## Acessibilidade

- `section id="sobre" aria-labelledby`.
- Lista de diferenciais em `ul`/`li`.
- `alt` descritivo na imagem.

## Critérios de aceite

- [ ] Fiel à estrutura da referência, com a paleta da task 002
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] Lista renderizada com `.map()` sobre `src/data/`
- [x] Props tipadas, sem `any`
- [ ] Responsivo em 360, 768, 1024 e 1440px
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Página "Sobre" separada.

## Dependências

- `home-page/002-design-system-e-componentes-base`

## Notas da implementação

- Revisada com base em `references/refsitecompleto3.jpg`: título centralizado + 3 colunas (ícone em círculo azul-marinho, título, texto e link "Saiba mais"). A ilustração `AboutVisual` foi removida.
- Diferenciais em `src/data/about.ts`.

**Pendente de validação no navegador:** fidelidade visual, responsividade (360/768/1024/1440), contraste e navegação por teclado (critérios desmarcados acima).
