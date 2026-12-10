# 001: Página inicial (Home) do site da Rodero

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Implementar a página inicial (one-page) da Rodero seguindo as referências de design: apresentação da empresa, serviços (consertos de computadores, notebooks e impressoras; limpeza, formatação, troca de peças e outros), sobre e contato. É uma task "guarda-chuva", dividida nas subtasks abaixo; ela é concluída quando todas estiverem concluídas.

## Subtasks

| # | Task | Depende de |
|---|---|---|
| 0 | [`setup-projeto/001`](../setup-projeto/001-configurar-projeto.md): configurar o projeto | — |
| 1 | [002](002-design-system-e-componentes-base.md): design system e componentes base | setup |
| 2 | [003](003-topbar-e-header.md): TopBar e Header | 002 |
| 3 | [004](004-hero-carrossel.md): Hero com carrossel automático | 002 |
| 4 | [005](005-faixa-de-orcamento.md): faixa de orçamento | 002, 004 |
| 5 | [006](006-secao-sobre.md): seção Sobre | 002 |
| 6 | [007](007-secao-servicos.md): seção Serviços | 002, 005 |
| 7 | [008](008-faixa-de-chamada.md): faixa de chamada | 002, 005 |
| 8 | [009](009-secao-contato.md): seção Contato | 003, 005 |
| 9 | [010](010-rodape.md): rodapé | 003, 007 |
| 10 | [011](011-montagem-da-home-e-seo.md): montagem da Home, SEO e revisão | 003 a 010 |

## Decisões

- **Layout e paleta revisados** com base em `references/refsitecompleto3.jpg`: paleta azul e branco (azul `primary`, azul-marinho `ink`, azul-claro `accent`), fontes Sora e Inter. Detalhes na task 002.
- **Nova ordem da página:** TopBar → Header (azul-marinho) → Hero (2 botões) → Sobre (título central + 3 colunas) → Orçamento (bloco dividido com formulário que abre o WhatsApp) → Serviços → Contato → Rodapé.
- As faixas das tasks 005 e 008 foram substituídas pelo bloco de orçamento (`sections/QuoteSection`).
- **Nova seção "Como chegar?"** (`sections/Location`, após Contato, com item no menu): endereço, horário, botões "Traçar rota" e "Abrir no Google Maps" e mapa via Google Maps Embed API (chave opcional em `VITE_GOOGLE_MAPS_API_KEY`; sem chave usa o embed público). Endereço real: Av. Doutor Eduardo Cotching, 1119 - Vila Formosa, São Paulo - SP (ver `info.md`).
- **Hero:** carrossel com troca automática (task 004).
- **Conteúdo real** (logo, contatos, textos, fotos): ainda não existe; o site usa placeholders em `src/data/` e as pendências estão no [TODO.md](../../../TODO.md).

## Design de referência

- Imagem(ns): `references/refsitecompleto1.jpg` (estilo azul e branco) e `references/refcompleto2jpg.jpg` (estilo grafite e azul)
- As duas são templates de terceiros: usar **apenas como inspiração de layout e estilo**. Não copiar nomes, logos, textos, ícones de marcas nem imagens delas.
- Trecho do design: página inteira. Mapeamento das seções:

| Seção do site da Rodero | Inspiração |
|---|---|
| TopBar (e-mail, telefone/WhatsApp, horário, redes sociais) | Barra superior das refs 1 e 2 |
| Header (logo + menu; hambúrguer no celular) | Menu das refs 1 e 2 |
| Hero (título, subtítulo, botão de ação, imagem de fundo) | Hero das refs 1 e 2 |
| CtaBanner ("Precisa de conserto? Solicite um orçamento") | Faixa "Do you need a repair?" da ref 1 |
| About ("Sobre a Rodero / Como podemos ajudar" + lista com ícones + imagem) | "About us / How can we help" da ref 1 e "About" da ref 2 |
| Services (cards com ícone circular, título, texto e botão) | Serviços com ícones circulares da ref 2 e "Our services" da ref 1 |
| CallToAction (faixa com fundo de imagem e chamada) | Faixa azul "Want to repair..." da ref 1 |
| Contact (WhatsApp, telefone, endereço, horário, mapa) | A definir (não há nas refs) |
| Footer (sobre, links rápidos, serviços, contato, redes, copyright) | Rodapé das refs 1 e 2 |

- Observações: as referências definem só **estrutura e layout**; cores e fontes são próprias (task 002). Hero em carrossel automático (task 004).

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** pages (compondo sections, layout, components e ui)
- **Caminho:** `src/pages/HomePage.tsx`
- **Arquivos previstos:**
  - `src/pages/HomePage.tsx`
  - `src/sections/TopBar/`, `Hero/`, `CtaBanner/`, `About/`, `Services/`, `CallToAction/`, `Contact/`
  - `src/components/layout/Header/`, `Footer/`, `MobileMenu/`
  - `src/components/ServiceCard/`, `src/components/FeatureItem/` (item com ícone da seção Sobre)
  - `src/components/ui/Button/`, `Container/`, `Heading/`, `SectionTitle/`, `IconCircle/`
  - `src/domain/service.ts`, `contact.ts`, `navigation.ts`, `hero.ts`
  - `src/data/services.ts`, `contact.ts`, `navigation.ts`, `hero.ts`, `about.ts`
  - `src/lib/cn.ts`, `src/lib/whatsapp.ts`
  - `src/hooks/useDisclosure.ts` (menu mobile)

## Reutilização

- **Já existe algo parecido?** Não. O projeto ainda não tem código.
- **Componentes/hooks/utils que serão usados:** os criados nesta task, reutilizados entre as seções (ex.: `Button` no Hero, CtaBanner, Services e CallToAction; `SectionTitle` em About, Services e Contact; `Container` em todas).
- **Novos componentes reutilizáveis que surgirão desta task:** `Button` (variantes `solid` e `outline`), `Container`, `Heading`, `SectionTitle`, `IconCircle`, `ServiceCard`, `FeatureItem`, `useDisclosure`, `cn()`, `buildWhatsAppLink()`.

## API (props)

```ts
type ButtonProps = {
  variant?: 'solid' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string; // renderiza <a> quando informado
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

type SectionTitleProps = {
  eyebrow?: string; // texto pequeno acima do título
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

type ServiceCardProps = {
  service: Service; // ícone, título, descrição e link
};
```

- **Variantes:** `Button`: `solid` e `outline`; `SectionTitle`: `align` esquerda/centro; seções com fundo `light` e `dark`/`primary`: A definir no design final.
- **Tamanhos:** `Button`: `sm`, `md`, `lg`.
- Aceita `className` e props nativas? Sim, em todos os componentes de `ui/`.

## Dados

- **Tipos em `src/domain/`:** `Service`, `ContactInfo`, `SocialLink`, `NavItem`, `HeroContent`
- **Conteúdo em `src/data/`:** `services.ts` (Conserto de computadores, Conserto de notebooks, Conserto de impressoras, Limpeza, Formatação, Troca de peças), `contact.ts`, `navigation.ts`, `hero.ts`, `about.ts`
- Textos definitivos, telefone, WhatsApp, e-mail, endereço, horário de atendimento e redes sociais da Rodero: placeholders até chegarem (ver [TODO.md](../../../TODO.md)).
- Nenhum texto, link ou contato fixo dentro do componente.

## Comportamento e estados

- [ ] Padrão
- [ ] Hover / foco em botões, links do menu e cards de serviço
- [ ] Ativo / selecionado: item do menu da seção visível (A definir)
- [ ] Desabilitado: não se aplica
- [ ] Aberto / fechado: menu mobile (fecha com Esc, ao clicar num link e ao clicar fora)
- [ ] Vazio / carregando: não se aplica (conteúdo estático)
- [ ] Rolagem suave até as seções ao clicar no menu
- [ ] Carrossel no hero com troca automática (anterior/próximo, autoplay pausável)

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px (celular) | TopBar reduzida (só telefone/WhatsApp); menu hambúrguer; hero com texto centralizado; serviços em 1 coluna; About com imagem abaixo do texto; rodapé empilhado |
| 768px (tablet) | Serviços em 2 colunas; About ainda empilhado; rodapé em 2 colunas |
| 1024px (notebook) | Menu completo no header; About em 2 colunas (texto + imagem); serviços em 3 colunas |
| 1440px (desktop) | Container com largura máxima centralizada; serviços em 3 ou 4 colunas (A definir conforme número de serviços); rodapé em 4 colunas |

## Acessibilidade

- Elemento semântico: `header`, `nav`, `main`, `section` (com `aria-labelledby` no título), `article` nos cards de serviço, `footer`.
- Textos alternativos / `aria-*` necessários: `alt` em imagens (vazio nas decorativas); `aria-expanded` e `aria-controls` no botão do menu mobile; `aria-label` em botões/links só com ícone (redes sociais, WhatsApp).
- Navegação por teclado: Tab percorre menu, botões e links; Esc fecha o menu mobile; carrossel (se houver) controlável por teclado e pausável.
- Um único `h1` (no Hero) e hierarquia de headings coerente.

## Critérios de aceite

- [ ] Fiel ao design em `references/`
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] Sem código duplicado; reutiliza o que já existe
- [x] Componente com até ~150 linhas e funções com até ~30 linhas
- [x] Props tipadas, sem `any`
- [x] Cores e fontes só via tokens do tema do Tailwind
- [x] Conteúdo vindo de `src/data/`
- [ ] Responsivo em 360, 768, 1024 e 1440px
- [ ] Acessível (semântica, teclado, foco visível, contraste)
- [x] `npm run lint` e `npm run build` sem erros
- [x] Todas as seções do mapeamento presentes na página
- [x] Links de WhatsApp e telefone funcionando (`https://wa.me/...` e `tel:`)
- [x] Paleta própria da task 002 definida como tokens no tema do Tailwind (nenhuma cor das referências)
- [x] Nenhum nome, logo, texto ou imagem dos templates de referência no site
- [x] Title, meta description e Open Graph da Rodero no `index.html`

## Fora do escopo

- Blog, newsletter, vitrine/venda de produtos ("latest hardware") e faixa de marcas parceiras presentes nas referências.
- Área de login, painel administrativo e qualquer back-end.
- Envio real de formulário de contato (o contato é por WhatsApp/telefone/e-mail).
- Outras páginas além da Home.
- Não alterar: `docs/architecture.md`, `CLAUDE.md`, `.claude/agents/`, `.claude/skills/`, `docs/tasks/_template.md` e os arquivos em `references/`.

## Dependências

- [`setup-projeto/001-configurar-projeto`](../setup-projeto/001-configurar-projeto.md)
- Subtasks 002 a 011 (ver tabela acima).
- Logo, imagens, textos e dados de contato da Rodero: não bloqueiam; ver [TODO.md](../../../TODO.md).

## Notas da implementação

- Todas as subtasks (002 a 011) e o setup foram implementados de uma vez; ver notas de cada uma.
- `npm run lint` e `npm run build` passam; `npm run dev` sobe em `http://localhost:5173` (respondeu 200).
- Maior arquivo tem 75 linhas; nenhum import quebra as camadas; nenhuma cor fora dos tokens.
- Conteúdo provisório marcado com `// TODO: ver TODO.md` em `src/data/`.

**Pendente de validação no navegador:** fidelidade visual, responsividade (360/768/1024/1440), contraste e navegação por teclado (critérios desmarcados acima).
