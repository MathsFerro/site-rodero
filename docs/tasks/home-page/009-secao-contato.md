# 009: Seção Contato

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Reúne as formas de contato da Rodero (WhatsApp, telefone, e-mail, endereço e horário) em cards, com mapa de localização ao lado.

## Design de referência

- Imagem(ns): as referências não têm seção de contato. Seguir o mesmo estilo dos cards de serviço (task 007) e os tokens da task 002.
- Observações: fundo branco; mapa com cantos arredondados.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** sections (+ components)
- **Caminho:** `src/sections/Contact/`
- **Arquivos previstos:** `Contact.tsx`, `index.ts`; `src/components/ContactCard/`; `src/components/MapEmbed/`; `src/data/contact.ts` (já criado na task 003)

## Reutilização

- **Já existe algo parecido?** `ContactLink` (task 003) e `ServiceCard` (task 007). `ContactCard` reaproveita `IconCircle` e o mesmo estilo de card.
- **Componentes/hooks/utils que serão usados:** `Section`, `Container`, `SectionTitle`, `IconCircle`, `Button`, `buildWhatsAppLink`.
- **Novos reutilizáveis:** `ContactCard`, `MapEmbed`.

## API (props)

```ts
type ContactCardProps = {
  icon: LucideIcon;
  label: string; // ex.: "WhatsApp"
  value: string; // ex.: "(11) 90000-0000"
  href?: string; // tel:, mailto:, wa.me
};

type MapEmbedProps = {
  src: string;
  title: string;
};
```

## Dados

- **Tipos:** `ContactInfo` (task 003)
- **Conteúdo:** `src/data/contact.ts`; todos os dados são placeholders (ver `TODO.md`). Enquanto não houver endereço, o mapa não é exibido.

## Comportamento e estados

- [ ] Hover / foco nos cards com link
- [ ] Mapa com `loading="lazy"`
- [ ] Mapa oculto quando não houver endereço configurado

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px | Cards em 1 coluna, mapa abaixo |
| 768px | Cards em 2 colunas, mapa abaixo |
| 1024px | Cards à esquerda, mapa à direita |
| 1440px | Igual, dentro do `Container` |

## Acessibilidade

- `section id="contato" aria-labelledby`.
- `iframe` do mapa com `title`.
- Links `tel:`/`mailto:` com texto visível.

## Critérios de aceite

- [ ] Estilo consistente com as demais seções e paleta da task 002
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] Cards via `.map()` sobre `src/data/contact.ts`
- [x] Props tipadas, sem `any`
- [ ] Responsivo em 360, 768, 1024 e 1440px
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Formulário de contato com envio.

## Dependências

- `home-page/003-topbar-e-header` (`ContactInfo`, `src/data/contact.ts`)
- `home-page/005-faixa-de-orcamento` (`buildWhatsAppLink`)

## Notas da implementação

- Canais de contato em `src/data/contact.ts` (`contactChannels`), reaproveitados no rodapé.
- O mapa saiu desta seção e foi para a nova seção "Como chegar?".
- Endereço e horário foram removidos daqui a pedido (aparecem em "Como chegar?" e no rodapé); ficaram WhatsApp, telefone e e-mail em 3 colunas.

**Pendente de validação no navegador:** fidelidade visual, responsividade (360/768/1024/1440), contraste e navegação por teclado (critérios desmarcados acima).
