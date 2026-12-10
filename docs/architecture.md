# Arquitetura

Como o código do site da Rodero é organizado e quais regras seguir ao escrevê-lo.

## Princípios

1. **Tudo é componente reutilizável.** Antes de criar algo novo, procure se já existe um componente que resolve (ou que resolve com uma nova prop/variante).
2. **Não duplique código (DRY).** Se um trecho de JSX, estilo ou lógica aparece duas vezes, extraia para um componente, hook ou função utilitária.
3. **Arquivos e funções pequenos.** Cada arquivo tem uma única responsabilidade. Se cresceu demais, divida.
4. **Separação de responsabilidades (Clean Architecture).** Conteúdo, regras e apresentação ficam em camadas distintas, e as dependências apontam sempre para dentro (para as camadas mais estáveis).
5. **Composição em vez de configuração.** Prefira montar componentes pequenos (`<Card><Card.Title/></Card>` ou `children`) a criar um componente gigante com dezenas de props.

## Camadas

```
pages  →  sections  →  components  →  ui
   \          \            \
    └──────────┴────────────┴──→  hooks / lib  →  domain
                  data  ────────────────────────→  domain
```

| Camada | Pasta | Responsabilidade | Pode importar de |
|---|---|---|---|
| **Domain** | `src/domain/` | Tipos e entidades do negócio (`Service`, `ContactInfo`, `Testimonial`). Sem React, sem dependências. | nada |
| **Data** | `src/data/` | Conteúdo estático do site (lista de serviços, contatos, textos, links). Objetos tipados pelo domain. | domain |
| **Lib** | `src/lib/` | Funções puras utilitárias (`cn`, `buildWhatsAppLink`, `formatPhone`). Sem JSX. | domain |
| **Hooks** | `src/hooks/` | Lógica com estado reutilizável (`useScrollPosition`, `useMediaQuery`, `useDisclosure`). | lib, domain |
| **UI** | `src/components/ui/` | Componentes genéricos e "burros", sem conhecimento do negócio: `Button`, `Container`, `Heading`, `Card`, `Icon`, `Badge`. | lib, hooks |
| **Components** | `src/components/` | Componentes compostos do site, que conhecem o domínio via props: `ServiceCard`, `ContactItem`, `Header`, `Footer`. | ui, lib, hooks, domain |
| **Sections** | `src/sections/` | Seções da página (`Hero`, `Services`, `About`, `Contact`). Leem `data/` e montam os componentes. | components, ui, data, hooks, lib |
| **Pages** | `src/pages/` | Páginas montadas a partir de seções. | sections, components |
| **App** | `src/app/` | Ponto de entrada, rotas, layout raiz e providers. | pages, components |

### Regras de dependência

- Uma camada **nunca** importa de uma camada acima dela (ex.: `ui` não importa de `sections`; `domain` não importa nada).
- Componentes de `ui/` e `components/` **recebem dados por props**; não importam de `data/` diretamente. Somente `sections/` (e `pages/`) leem `data/`.
- Textos, números de telefone, endereços e links **nunca** ficam fixos dentro de componentes: ficam em `src/data/`.

## Estrutura de pastas

```
rodero-site/
├── references/                 # Designs (.png) de referência
├── public/                     # Arquivos estáticos (favicon, robots.txt)
└── src/
    ├── app/
    │   ├── App.tsx
    │   └── router.tsx          # (se houver mais de uma página)
    ├── pages/
    │   └── HomePage.tsx
    ├── sections/
    │   ├── Hero/
    │   ├── Services/
    │   ├── About/
    │   └── Contact/
    ├── components/
    │   ├── ui/                 # Button, Container, Heading, Card, Icon...
    │   ├── layout/             # Header, Footer, MobileMenu
    │   └── ServiceCard/
    ├── domain/                 # service.ts, contact.ts (tipos)
    ├── data/                   # services.ts, contact.ts, navigation.ts
    ├── hooks/
    ├── lib/                    # cn.ts, whatsapp.ts
    ├── assets/                 # Imagens e logos
    ├── styles/
    │   └── index.css           # Diretivas do Tailwind e estilos globais
    └── main.tsx
```

Quando um componente tiver arquivos auxiliares (subcomponentes, variantes, testes), use uma pasta com `index.ts` exportando o público:

```
components/ServiceCard/
├── ServiceCard.tsx
├── ServiceCardIcon.tsx
└── index.ts
```

## Clean Code

### Tamanho

- **Componente:** idealmente até ~100 linhas; acima de ~150, divida obrigatoriamente.
- **Função/hook:** idealmente até ~30 linhas.
- **JSX:** se um bloco tem mais de ~3 níveis de aninhamento ou se repete, extraia um subcomponente.
- Listas são renderizadas com `.map()` sobre dados de `data/`, nunca copiando o mesmo JSX várias vezes.

### Nomes

- Componentes e tipos em `PascalCase`; funções, variáveis e hooks em `camelCase`; hooks começam com `use`.
- Nomes descritivos e sem abreviações (`servicesList`, não `sl`).
- Funções com verbo (`buildWhatsAppLink`), booleanos com `is/has/should` (`isMenuOpen`).
- Handlers: `handleX` dentro do componente, `onX` nas props.

### Componentes

- Componentes funcionais, **um componente exportado por arquivo**.
- Props sempre tipadas com `type XProps = {...}`; prefira poucas props bem nomeadas.
- Componentes de `ui/` aceitam `className` e repassam props nativas (`...rest`) para serem extensíveis.
- Variações visuais (ex.: `variant="primary" | "outline"`, `size="sm" | "md"`) são feitas com um mapa de classes, não com `if`s espalhados.
- Combine classes com o helper `cn()` (`clsx` + `tailwind-merge`) em `src/lib/cn.ts`.
- Lógica com estado ou efeitos que não é visual vai para um hook em `hooks/`.

### Estilo e tema

- Apenas classes do Tailwind; CSS avulso só em `styles/index.css` para estilos globais.
- Cores, fontes, espaçamentos e breakpoints do design são definidos **uma única vez** no tema do Tailwind e usados por nome (`bg-primary`, `font-heading`), nunca como valores soltos (`bg-[#1a2b3c]`).

### Geral

- Sem "números mágicos" ou strings repetidas: transforme em constantes nomeadas.
- Sem código morto, `console.log` ou comentários de código antigo.
- Comentários explicam o **porquê**, não o **o quê**; código claro dispensa comentário.
- Imports absolutos com alias `@/` (ex.: `import { Button } from '@/components/ui'`).

## Checklist antes de criar algo

- [ ] Já existe um componente/hook/função que faz isso ou quase isso?
- [ ] Em qual camada isso pertence? As importações respeitam as regras de dependência?
- [ ] O conteúdo (texto, link, contato) está em `data/` e não fixo no componente?
- [ ] O arquivo ficou pequeno e com uma única responsabilidade?
- [ ] Funciona em todas as larguras de tela?
