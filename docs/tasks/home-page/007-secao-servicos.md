# 007: Seção Serviços

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Grid de cards com os serviços da Rodero: conserto de computadores, conserto de notebooks, conserto de impressoras, limpeza, formatação e troca de peças. Cada card tem ícone em círculo, título, descrição curta e botão "Solicitar orçamento" (WhatsApp com mensagem já citando o serviço).

## Design de referência

- Imagem(ns): `references/refcompleto2jpg.jpg` (cards com ícone circular, título, texto e botão com contorno) e `references/refsitecompleto1.jpg` ("Our services").
- Observações: fundo `surface`; card branco com borda/sombra leve; ícone em `IconCircle`.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** sections (+ components)
- **Caminho:** `src/sections/Services/`
- **Arquivos previstos:** `Services.tsx`, `index.ts`; `src/components/ServiceCard/`; `src/domain/service.ts`; `src/data/services.ts`

## Reutilização

- **Já existe algo parecido?** Não.
- **Componentes/hooks/utils que serão usados:** `Section`, `Container`, `SectionTitle`, `IconCircle`, `Button`, `buildWhatsAppLink`.
- **Novos reutilizáveis:** `ServiceCard`.

## API (props)

```ts
type ServiceCardProps = {
  service: Service;
  ctaLabel: string;
  ctaHref: string;
};
```

## Dados

- **Tipos:** `Service { id; icon; title; description }`
- **Conteúdo:** `src/data/services.ts` com os 6 serviços; descrições definitivas: placeholders (ver `TODO.md`).

## Comportamento e estados

- [ ] Hover no card (leve elevação) e foco no botão
- [ ] Botão abre o WhatsApp com mensagem do serviço

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px | 1 coluna |
| 768px | 2 colunas |
| 1024px | 3 colunas |
| 1440px | 3 colunas (6 serviços = 2 linhas), dentro do `Container` |

## Acessibilidade

- `section id="servicos" aria-labelledby`.
- Cards como `article` dentro de `ul`/`li`, título `h3`.
- Botão com texto que identifique o serviço para leitores de tela (ex.: `aria-label="Solicitar orçamento de formatação"`).

## Critérios de aceite

- [ ] Fiel à estrutura das referências, com a paleta da task 002
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] Cards via `.map()` sobre `src/data/services.ts`
- [x] Props tipadas, sem `any`
- [ ] Responsivo em 360, 768, 1024 e 1440px
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Página de detalhe de cada serviço.
- Preços.

## Dependências

- `home-page/002-design-system-e-componentes-base`
- `home-page/005-faixa-de-orcamento` (`buildWhatsAppLink`)

## Notas da implementação

- Cada botão abre o WhatsApp com mensagem citando o serviço (`whatsappLinkFor` em `data/contact.ts`).
- 3 colunas a partir de `lg` (6 serviços = 2 linhas).

**Pendente de validação no navegador:** fidelidade visual, responsividade (360/768/1024/1440), contraste e navegação por teclado (critérios desmarcados acima).
