# 002: Design system e componentes base

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Definir a identidade visual própria da Rodero (cores e fontes) como tokens do Tailwind e criar os componentes de UI genéricos usados por todas as seções. Evita duplicação nas tasks seguintes.

## Design de referência

- Imagem(ns): `references/refsitecompleto1.jpg` e `references/refcompleto2jpg.jpg`, **só para estrutura** (botões sólidos e com contorno, ícones em círculo, títulos de seção).
- **As cores das referências não devem ser usadas.** A paleta abaixo é própria da Rodero.

### Paleta (tokens)

| Token | Valor | Uso |
|---|---|---|
| `primary` | `#1F5FD6` | Azul principal: botões, links e destaques |
| `primary-dark` | `#174AA8` | Hover de `primary` |
| `primary-soft` | `#E8F0FC` | Fundos suaves e bordas |
| `accent` | `#5CB3FF` | Azul-claro de detalhe em fundo escuro (títulos pequenos, indicadores) |
| `accent-dark` | `#3A9BF0` | Hover de `accent` |
| `ink` | `#163A6E` | Azul-marinho: topbar, header, hero, bloco de orçamento e rodapé |
| `ink-soft` | `#1F4C8F` | Variação do azul-marinho |
| `surface` | `#F2F6FC` | Fundo azulado claro das seções alternadas |
| `content` | `#1C2B3F` | Texto principal |
| `muted` | `#5A6B82` | Texto secundário |

- Paleta azul e branco (revisada a partir de `references/refsitecompleto3.jpg`). Contraste AA medido: todas as combinações usadas ficam entre 4,99 e 9,24.
- Token extra: `muted-light` `#B4C3D9` (texto em fundo escuro).

### Tipografia

- Títulos: **Sora** (600/700). Texto: **Inter** (400/500/600). Carregar via `@fontsource` (sem depender do Google Fonts em tempo de execução).

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** ui (+ tema)
- **Caminho:** `src/components/ui/`
- **Arquivos previstos:**
  - Tokens no tema do Tailwind e fontes em `src/styles/index.css`
  - `ui/Button/`, `ui/Container/`, `ui/Heading/`, `ui/SectionTitle/`, `ui/IconCircle/`, `ui/Section/`
  - `ui/index.ts` exportando todos

## Reutilização

- **Já existe algo parecido?** Não.
- **Componentes/hooks/utils que serão usados:** `cn()` (`setup-projeto/001`).
- **Novos componentes reutilizáveis:** todos os listados acima.

## API (props)

```ts
type ButtonProps = {
  variant?: 'primary' | 'accent' | 'outline' | 'outline-light';
  size?: 'sm' | 'md' | 'lg';
  href?: string; // renderiza <a> quando informado
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

type SectionProps = {
  id: string; // âncora do menu
  tone?: 'light' | 'surface' | 'dark';
} & React.HTMLAttributes<HTMLElement>;

type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
};

type IconCircleProps = {
  icon: LucideIcon;
  size?: 'md' | 'lg';
  tone?: 'primary' | 'dark';
};
```

- Aceita `className` e props nativas? Sim, em todos.

## Dados

- Não se aplica.

## Comportamento e estados

- [ ] Padrão
- [ ] Hover / foco (foco visível em `Button` e links)
- [ ] Desabilitado em `Button`

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px | `Container` com padding lateral de 16px; títulos menores |
| 768px | Padding 24px |
| 1024px | Padding 32px |
| 1440px | `Container` com largura máxima ~1200px centralizada |

## Acessibilidade

- `Button` vira `<a>` quando tem `href`, `<button>` caso contrário.
- `Heading` permite escolher o nível (`as="h1" | "h2" | "h3"`) independente do tamanho visual.
- Ícones decorativos com `aria-hidden`.

## Critérios de aceite

- [ ] Fiel à estrutura das referências, com a paleta própria
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] Sem código duplicado
- [x] Componentes com até ~150 linhas e funções com até ~30 linhas
- [x] Props tipadas, sem `any`
- [x] Nenhuma cor fora dos tokens
- [x] Variantes via mapa de classes + `cn()`
- [x] Contraste AA validado
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Seções do site.
- Não alterar `docs/` (exceto esta task), `CLAUDE.md`, `.claude/` e `references/`.

## Dependências

- `setup-projeto/001-configurar-projeto`

## Notas da implementação

- Azuis escuros clareados a pedido: `ink` #0B1F3A → #163A6E e `ink-soft` #12305A → #1F4C8F; degradê do hero termina em `primary`. Contraste sobre `ink`: branco 11,26 · muted-light 6,30 · accent 5,01.

- Tokens em `@theme` (`src/styles/index.css`), incluindo `muted-light` (texto em fundo escuro) e `spacing-header`.
- `Button` renderiza `<a>` quando recebe `href`; links externos ganham `target="_blank"` e `rel` via `src/lib/links.ts`.
- `IconCircle` ganhou o tom `soft`, usado na maior parte dos ícones.
- Contraste AA medido por script (fórmula WCAG) após a troca para a paleta azul.
- Novos componentes de `ui/`: `SelectField` (formulário de orçamento) e `ArrowLink` (link com seta, variantes `text` e `pill`).

**Pendente de validação no navegador:** fidelidade visual, responsividade (360/768/1024/1440), contraste e navegação por teclado (critérios desmarcados acima).
