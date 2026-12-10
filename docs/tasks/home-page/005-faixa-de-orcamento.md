# 005: Faixa de orçamento (CtaBanner)

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Faixa logo abaixo do hero, sobreposta à borda inferior dele, com ícone, chamada curta ("Seu computador está com problema?") e botão "Solicitar orçamento" que abre o WhatsApp.

## Design de referência

- Imagem(ns): `references/refsitecompleto1.jpg` (faixa "Do you need a repair? / Request a quote" abaixo do hero).
- Observações: fundo `primary` com o botão em `accent`; leve sobreposição ao hero no desktop.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** sections
- **Caminho:** `src/sections/CtaBanner/`
- **Arquivos previstos:** `CtaBanner.tsx`, `index.ts`; `src/data/ctaBanner.ts`; `src/lib/whatsapp.ts`

## Reutilização

- **Já existe algo parecido?** A faixa da task 008 é parecida, mas com fundo de imagem e outro layout: manter separadas, compartilhando `Button`, `IconCircle` e `buildWhatsAppLink`.
- **Componentes/hooks/utils que serão usados:** `Container`, `IconCircle`, `Button`, `cn()`.
- **Novos reutilizáveis:** `buildWhatsAppLink(phone, message)` em `lib/`.

## API (props)

```ts
// Sem props: a seção lê src/data/ctaBanner.ts
function buildWhatsAppLink(phone: string, message?: string): string;
```

## Dados

- **Tipos:** `CallToAction { title; description; cta: { label; href } }`
- **Conteúdo:** `src/data/ctaBanner.ts`; número de WhatsApp vem de `src/data/contact.ts` (placeholder, ver `TODO.md`).

## Comportamento e estados

- [ ] Hover / foco no botão
- [ ] Botão abre o WhatsApp em nova aba (`rel="noopener noreferrer"`)

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px | Empilhado e centralizado; sem sobreposição ao hero |
| 768px | Ícone + texto em linha, botão abaixo |
| 1024px | Tudo em uma linha; sobrepõe o hero |
| 1440px | Igual, dentro do `Container` |

## Acessibilidade

- `section aria-labelledby` apontando para o título.
- Ícone decorativo com `aria-hidden`.
- Link do WhatsApp com texto claro (sem depender só do ícone).

## Critérios de aceite

- [ ] Fiel à estrutura da referência, com a paleta da task 002
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] Props tipadas, sem `any`; conteúdo vindo de `src/data/`
- [x] `buildWhatsAppLink` com encode correto da mensagem
- [ ] Responsivo em 360, 768, 1024 e 1440px
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Formulário de orçamento.

## Dependências

- `home-page/002-design-system-e-componentes-base`
- `home-page/004-hero-carrossel` (para a sobreposição)

## Notas da implementação

> **Substituída** pelo bloco de orçamento (`sections/QuoteSection`) na revisão de layout baseada em `references/refsitecompleto3.jpg`. O componente desta task foi removido.

- Sobrepõe o hero só a partir de `lg` (`-mt-14`).
- Tipo `CallToAction` em `domain/cta.ts`, compartilhado com a task 008.

**Pendente de validação no navegador:** fidelidade visual, responsividade (360/768/1024/1440), contraste e navegação por teclado (critérios desmarcados acima).
