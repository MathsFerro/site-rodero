# 001: Configurar Google Analytics (GA4)

## Status

- [x] A fazer · [ ] Em andamento · [ ] Em revisão · [ ] Concluída

## Descrição

Integrar o Google Analytics 4 ao site para medir visitas e saber como os clientes entram em contato com a Rodero (WhatsApp, telefone, formulário de orçamento). O script só deve ser carregado em produção e quando houver um ID de medição configurado.

## Design de referência

- Imagem(ns): não se aplica (integração sem interface visual).
- Observações: se for decidido exibir um aviso de cookies/consentimento (LGPD), ele vira uma task própria com design.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** lib (funções puras de analytics) + app (inicialização) + data (nomes dos eventos)
- **Arquivos previstos:**
  - `src/lib/analytics.ts`: `initAnalytics(measurementId)` (injeta o `gtag.js` e chama `gtag('config', ...)`) e `trackEvent(name, params?)` (não faz nada se o GA não estiver carregado)
  - `src/domain/analytics.ts`: tipo `AnalyticsEvent` (nomes de eventos permitidos e parâmetros)
  - `src/data/analytics.ts`: constantes com os nomes dos eventos (`whatsapp_click`, `phone_click`, `quote_form_submit`, `map_click`, `social_click`, `section_view`)
  - `src/hooks/useTrackSectionView.ts`: observa as seções (ids de `SECTION_IDS`) e dispara `section_view` uma vez por seção
  - `src/vite-env.d.ts` (ou equivalente): tipagem de `import.meta.env.VITE_GA_MEASUREMENT_ID` e de `window.gtag`/`window.dataLayer`
  - `.env.example`: documenta a variável `VITE_GA_MEASUREMENT_ID`
  - `src/main.tsx`: chama `initAnalytics` apenas quando `import.meta.env.PROD` e o ID existirem

## Reutilização

- **Já existe algo parecido?** Não há nenhuma integração de analytics no projeto.
- **Componentes/hooks/utils que serão usados:** `ContactLink`, `QuoteForm`, `MapEmbed`, `SocialLinks`/`SocialIcon`, os links de WhatsApp gerados por `buildWhatsAppLink` (`src/lib/whatsapp.ts`) e `SECTION_IDS` (`src/data/navigation.ts`) são os pontos onde os eventos serão disparados.
- **Novos utilitários reutilizáveis que surgirão desta task:** `trackEvent()` em `src/lib/analytics.ts`.

## API

```ts
// src/lib/analytics.ts
function initAnalytics(measurementId: string): void;
function trackEvent(event: AnalyticsEvent, params?: Record<string, string | number>): void;
```

- Componentes de `components/` não importam `data/`: recebem um callback (`onClick`/`onSubmit`) ou o nome do evento por props, passado pelas `sections/`. A forma exata fica A definir na implementação, sem quebrar as regras de dependência.

## Dados

- **Tipos em `src/domain/`:** `AnalyticsEvent`
- **Conteúdo em `src/data/`:** `analytics.ts` (nomes dos eventos)
- **Configuração:** ID de medição via variável de ambiente `VITE_GA_MEASUREMENT_ID` (nunca fixo no código). ID real: pendente no [TODO.md](../../../TODO.md), seção Publicação. Em produção, a variável é cadastrada nas Environment Variables do projeto no Vercel.

## Comportamento e estados

- [ ] Em desenvolvimento (`npm run dev`), o GA não é carregado e nenhum evento é enviado
- [ ] Em produção sem `VITE_GA_MEASUREMENT_ID`, o site funciona normalmente, sem erros no console
- [ ] Em produção com o ID, o `gtag.js` é carregado de forma assíncrona e registra o `page_view`
- [ ] Clique em link de WhatsApp dispara `whatsapp_click`
- [ ] Clique em link de telefone (`tel:`) dispara `phone_click`
- [ ] Envio do formulário de orçamento dispara `quote_form_submit`
- [ ] Clique no mapa / link "Como chegar" dispara `map_click`
- [ ] Clique em rede social dispara `social_click` com o parâmetro `network` (ex.: `instagram`)
- [ ] Rolagem até uma seção dispara `section_view` com o parâmetro `section` (ex.: `servicos`), **uma vez por seção por visita**, usando `IntersectionObserver` em um hook (`src/hooks/useTrackSectionView.ts`)
- [ ] Consentimento de cookies: não será exibido aviso; o GA é carregado direto (decisão do cliente)

## Responsividade

Não se aplica (sem interface). Os eventos devem funcionar igual em celular e desktop.

## Acessibilidade

Não se aplica. A integração não pode alterar a semântica, o foco nem o comportamento dos links e do formulário.

## Critérios de aceite

- [ ] Respeita as camadas e regras de dependência do architecture.md
- [ ] Sem código duplicado: todo disparo de evento passa por `trackEvent()`
- [ ] Props e funções tipadas, sem `any` (inclusive `window.gtag`)
- [ ] ID de medição lido de `import.meta.env`, documentado em `.env.example`; `.env` real fora do git
- [ ] GA carregado só em produção e só com ID configurado
- [ ] Script carregado com `async`, sem atrasar a renderização da página
- [ ] Eventos visíveis no relatório "Tempo real" do GA4 após deploy (ou no DebugView)
- [ ] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Alterar layout, cores, textos ou estilos de qualquer seção ou componente
- Alterar `index.html` além do estritamente necessário (as meta tags de SEO/Open Graph ficam como estão)
- Banner de cookies / tela de consentimento (decidido que não haverá)
- Google Tag Manager, Meta Pixel ou outras ferramentas de rastreamento
- Configuração da conta/propriedade no painel do Google Analytics
- Adicionar React Router ou rastreamento de mudança de rota (o site tem uma página só)
- Instalar bibliotecas de terceiros para GA (ex.: `react-ga4`), salvo decisão em contrário

## Dependências

- `home-page/009-secao-contato` e `home-page/005-faixa-de-orcamento` (links de contato e `QuoteForm` precisam existir para os eventos)
- ID de medição do GA4 da Rodero (pendência de conteúdo)

## Notas da implementação

<Preenchido ao concluir: decisões tomadas, divergências do design e o motivo, pendências.>
