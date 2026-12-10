# 003: TopBar e Header (menu com versão mobile)

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Barra superior com contatos rápidos e redes sociais, seguida do header com logo e menu de navegação por âncoras. No celular, o menu vira hambúrguer.

## Design de referência

- Imagem(ns): `references/refsitecompleto1.jpg` (barra superior + menu no topo) e `references/refcompleto2jpg.jpg` (topbar com e-mail, telefone e horário).
- Trecho do design: topo da página.
- Observações: TopBar em fundo `ink`; header branco, fixo no topo ao rolar (sticky) com sombra leve após rolar. Cores: tokens da task 002.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** sections (TopBar) e components/layout (Header, MobileMenu)
- **Caminho:** `src/sections/TopBar/`, `src/components/layout/Header/`, `src/components/layout/MobileMenu/`
- **Arquivos previstos:**
  - `TopBar.tsx`, `ContactLink.tsx`, `SocialLinks.tsx` (em `components/`, reutilizado no Footer)
  - `Header.tsx`, `NavLinks.tsx`, `MobileMenu.tsx`, `Logo.tsx`
  - `src/hooks/useDisclosure.ts`, `src/hooks/useScrolled.ts`
  - `src/domain/navigation.ts`, `src/domain/contact.ts`
  - `src/data/navigation.ts`, `src/data/contact.ts`

## Reutilização

- **Já existe algo parecido?** Não.
- **Componentes/hooks/utils que serão usados:** `Container`, `Button` (CTA "Orçamento" no header), `cn()`.
- **Novos reutilizáveis:** `SocialLinks`, `ContactLink`, `Logo`, `NavLinks` (também no Footer), `useDisclosure`, `useScrolled`.

## API (props)

```ts
type NavLinksProps = {
  items: NavItem[];
  orientation?: 'horizontal' | 'vertical';
  onNavigate?: () => void; // fecha o menu mobile
};

type MobileMenuProps = {
  isOpen: boolean;
  items: NavItem[];
  onClose: () => void;
};
```

- Aceita `className` e props nativas? Sim.

## Dados

- **Tipos:** `NavItem { label; href }`, `ContactInfo`, `SocialLink { label; href; icon }`
- **Conteúdo:** menu: Início, Sobre, Serviços, Contato. Contatos e redes: placeholders (ver `TODO.md`).
- Logo: texto "Rodero" estilizado até chegar o logo definitivo (ver `TODO.md`).

## Comportamento e estados

- [ ] Hover / foco nos links
- [ ] Header sticky com sombra após rolar
- [ ] Menu mobile abre/fecha; fecha com Esc, ao clicar num link e ao clicar fora; trava a rolagem do body quando aberto
- [ ] Rolagem suave até a seção

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px | TopBar só com WhatsApp/telefone; header com logo + hambúrguer |
| 768px | TopBar com telefone, e-mail e redes; hambúrguer |
| 1024px | Menu completo + botão "Orçamento" |
| 1440px | Igual, dentro do `Container` |

## Acessibilidade

- `header` + `nav aria-label="Menu principal"`.
- Botão hambúrguer com `aria-expanded`, `aria-controls` e `aria-label`.
- Foco vai para o menu ao abrir e volta ao botão ao fechar.
- Links de redes com `aria-label`.

## Critérios de aceite

- [ ] Fiel à estrutura das referências, com a paleta da task 002
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] Sem código duplicado (NavLinks e SocialLinks reutilizados)
- [x] Componentes com até ~150 linhas e funções com até ~30 linhas
- [x] Props tipadas, sem `any`
- [x] Conteúdo vindo de `src/data/`
- [ ] Responsivo em 360, 768, 1024 e 1440px
- [ ] Acessível (teclado, foco, aria)
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Indicação do item ativo conforme a rolagem (pode virar task futura).
- Não alterar componentes de `ui/` além de ajustes necessários documentados nas notas.

## Dependências

- `home-page/002-design-system-e-componentes-base`

## Notas da implementação

- O lucide 1.x não tem mais ícones de marcas: Instagram e Facebook são SVGs simples em `components/SocialIcon`.
- Logo provisório: ícone + texto "Rodero." em `components/layout/Logo`.
- `MobileMenu` fecha com Esc, clique fora e clique em link, trava a rolagem do body e devolve o foco ao botão.
- Botão "Solicitar orçamento" no header (desktop) e no menu mobile.

**Pendente de validação no navegador:** fidelidade visual, responsividade (360/768/1024/1440), contraste e navegação por teclado (critérios desmarcados acima).
