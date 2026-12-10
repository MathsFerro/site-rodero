# 004: Hero com carrossel automático

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Seção principal com slides que trocam sozinhos. Cada slide tem imagem de fundo, título, subtítulo e botão de ação (ex.: "Fale no WhatsApp", "Conheça os serviços"). Contém o único `h1` da página.

## Design de referência

- Imagem(ns): `references/refsitecompleto1.jpg` e `references/refcompleto2jpg.jpg` (hero com setas laterais e texto sobre a imagem).
- Trecho do design: primeira dobra.
- Observações: overlay escuro (`ink` com opacidade) sobre a imagem para legibilidade; setas e indicadores (bolinhas) de slide; transição de fade.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** sections (+ hooks e components)
- **Caminho:** `src/sections/Hero/`
- **Arquivos previstos:**
  - `Hero.tsx`, `HeroSlide.tsx`
  - `src/components/Carousel/` (`Carousel.tsx`, `CarouselControls.tsx`, `CarouselDots.tsx`): genérico, recebe os slides como `children`/render
  - `src/hooks/useCarousel.ts` (índice, próximo, anterior, autoplay, pausa)
  - `src/domain/hero.ts`, `src/data/hero.ts`

## Reutilização

- **Já existe algo parecido?** Não.
- **Componentes/hooks/utils que serão usados:** `Container`, `Heading`, `Button`, `cn()`.
- **Novos reutilizáveis:** `Carousel` e `useCarousel` (sem biblioteca externa).

## API (props)

```ts
type UseCarouselOptions = {
  length: number;
  interval?: number; // padrão 6000ms
  autoplay?: boolean;
};

type CarouselProps<T> = {
  items: T[];
  renderItem: (item: T, isActive: boolean) => React.ReactNode;
  label: string; // aria-label do carrossel
  interval?: number;
};
```

## Dados

- **Tipos:** `HeroSlide { id; title; subtitle; image; imageAlt; cta: { label; href } }`
- **Conteúdo:** 3 slides (ex.: consertos de computadores e notebooks; impressoras; limpeza e formatação). Textos e fotos: placeholders (ver `TODO.md`).

## Comportamento e estados

- [ ] Troca automática a cada ~6s
- [ ] Pausa ao passar o mouse, ao focar e com botão pausar/reproduzir
- [ ] Setas anterior/próximo e indicadores clicáveis
- [ ] Volta ao primeiro slide após o último
- [ ] Sem autoplay quando `prefers-reduced-motion: reduce`
- [ ] Primeiro slide com imagem carregada de forma prioritária; demais com `loading="lazy"`

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px | Altura ~70vh; texto centralizado; setas ocultas (só indicadores) |
| 768px | Texto à esquerda; setas visíveis |
| 1024px | Altura ~80vh |
| 1440px | Altura máxima ~720px; texto dentro do `Container` |

## Acessibilidade

- `section aria-roledescription="carrossel"` com `aria-label`; cada slide com `aria-roledescription="slide"` e "x de n".
- Slides inativos com `aria-hidden` e sem foco.
- Botões com `aria-label` ("Slide anterior", "Próximo slide", "Pausar").
- Apenas o título do slide ativo é `h1`; os demais usam `p` com o mesmo estilo (ou um único `h1` fixo, A definir na implementação).

## Critérios de aceite

- [ ] Fiel à estrutura das referências, com a paleta da task 002
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] `Carousel` genérico, sem conhecimento do domínio
- [x] Componentes com até ~150 linhas e funções com até ~30 linhas
- [x] Props tipadas, sem `any`
- [x] Conteúdo vindo de `src/data/`
- [ ] Responsivo em 360, 768, 1024 e 1440px
- [x] Autoplay pausável e respeita movimento reduzido
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Biblioteca externa de carrossel.
- Gestos de arrastar (swipe) no celular (task futura, se necessário).

## Dependências

- `home-page/002-design-system-e-componentes-base`

## Notas da implementação

- Carrossel próprio (`components/Carousel` + `hooks/useCarousel`), sem biblioteca.
- Troca a cada 6s; pausa com mouse/foco; sem autoplay com `prefers-reduced-motion`.
- Setas e botão pausar/reproduzir removidos a pedido; ficaram só os indicadores (pontinhos), centralizados na parte inferior.
- `h1` único e fixo (`sr-only`) com o nome e a proposta da Rodero; títulos dos slides são `p` estilizados.
- Sem fotos: fundo em gradiente dos tokens + ilustração com ícone (`HeroVisual`). `HeroSlide.image` já é suportado.

**Pendente de validação no navegador:** fidelidade visual, responsividade (360/768/1024/1440), contraste e navegação por teclado (critérios desmarcados acima).
