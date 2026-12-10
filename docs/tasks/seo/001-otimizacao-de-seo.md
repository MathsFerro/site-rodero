# 001: Otimização de SEO (técnico e local)

## Status

- [x] A fazer · [ ] Em andamento · [ ] Em revisão · [ ] Concluída

## Descrição

Aplicar técnicas de SEO para que o site da Rodero seja bem indexado e apareça bem colocado no Google, principalmente em buscas locais (ex.: "conserto de notebook em São Paulo"). Complementa o SEO básico da `home-page/011` (title, description e Open Graph já existem no `index.html`) com dados estruturados, arquivos de rastreamento, HTML pré-renderizado e boas práticas de conteúdo e performance.

## Design de referência

- Imagem(ns): não se aplica (task sem mudança visual).
- Trecho do design: não se aplica.
- Observações: nenhuma alteração de layout, cores ou textos visíveis além de ajustes pontuais de headings/alt/palavras-chave aprovados pelo usuário.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** data, lib e configuração (index.html, public, vite)
- **Caminho:** `src/data/seo.ts`, `src/lib/structuredData.ts`, `index.html`, `public/`
- **Arquivos previstos:**
  - `src/data/seo.ts`: URL canônica do site, título, description, palavras-chave, cidade/região atendida, caminho da imagem de compartilhamento
  - `src/lib/structuredData.ts`: função pura que monta o JSON-LD `LocalBusiness` (subtipo `ComputerStore` ou `ElectronicsStore`, a definir) a partir de `site`, `contact`, `services` e `seo`
  - `index.html`: `link rel="canonical"`, `og:url`, `og:image` (+ width/height/alt), Twitter Card (`summary_large_image`), `meta robots`, `<script type="application/ld+json">`
  - `public/robots.txt` (com link para o sitemap)
  - `public/sitemap.xml`
  - `public/og-image.webp|jpg` (1200×630) — placeholder até chegar a imagem definitiva
  - `vite.config.ts`: prerender/SSG da home e injeção do JSON-LD no HTML no build (aprovado pelo usuário; plugin a escolher na implementação, ex.: `vite-plugin-prerender` ou `vite-react-ssg`)

## Reutilização

- **Já existe algo parecido?** Sim, parcialmente: meta tags básicas no `index.html` (task `home-page/011`). Não há dados estruturados, canonical, og:image, robots.txt nem sitemap.
- **Componentes/hooks/utils que serão usados:** `site` (`src/data/site.ts`), `contact`, `phoneLink`, `contactChannels` (`src/data/contact.ts`), `services` (`src/data/services.ts`). Nome, telefone, endereço e horário **não** devem ser duplicados em `seo.ts`.
- **Novos componentes reutilizáveis que surgirão desta task:** `buildLocalBusinessSchema()` em `src/lib/`.

## API (props)

Não se aplica (sem componentes React). Assinatura prevista:

```ts
function buildLocalBusinessSchema(input: {
  site: typeof site;
  contact: ContactInfo;
  services: Service[];
  seo: SeoConfig;
}): Record<string, unknown>;
```

- **Variantes:** não se aplica.
- **Tamanhos:** não se aplica.
- Aceita `className` e props nativas? Não se aplica.

## Dados

- **Tipos em `src/domain/`:** `SeoConfig` (`siteUrl`, `title`, `description`, `keywords`, `areaServed`, `ogImage`, `geo?`).
- **Conteúdo em `src/data/`:** `seo.ts` com `siteUrl: 'https://www.roderoinformatica.com/'` e `areaServed: São Paulo, SP`. Placeholders marcados `// TODO: ver TODO.md` só para bairros atendidos, coordenadas e imagem OG.
- Horário de atendimento no JSON-LD (`openingHoursSpecification`): A definir (hoje é texto livre em `contact.businessHours`; pode exigir um formato estruturado).
- Nenhum texto, link ou contato fixo dentro de componentes ou da função de schema.

## Comportamento e estados

- [ ] HTML entregue ao Google já contém o conteúdo da home (prerender), não só `<div id="root">`
- [ ] JSON-LD presente no HTML do build e válido
- [ ] `robots.txt` e `sitemap.xml` acessíveis na raiz do site
- [ ] URL canônica única: `https://www.roderoinformatica.com/` (com `www` e barra final, igual em canonical, `og:url`, sitemap e JSON-LD)
- [ ] Revisão de conteúdo: um único `h1` com serviço + região; `h2`/`h3` descritivos com termos que o cliente busca ("conserto de notebook", "formatação de computador", "manutenção de impressora")
- [ ] `alt` descritivo em todas as imagens; nomes de arquivo de imagem descritivos
- [ ] Core Web Vitals: imagens `.webp` com `width`/`height`, `loading="lazy"` fora da dobra, `fetchpriority="high"` na imagem principal do hero, fontes com `font-display: swap`
- [ ] Links externos (WhatsApp, redes sociais) com `rel="noopener"`; telefone com `tel:`

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px (celular) | Sem mudança visual; Lighthouse mobile SEO ≥ 95, sem rolagem horizontal, alvos de toque adequados |
| 768px (tablet) | Sem mudança visual |
| 1024px (notebook) | Sem mudança visual |
| 1440px (desktop) | Sem mudança visual |

## Acessibilidade

- Elemento semântico: manter `header`, `nav`, `main`, `section`, `footer` (Google também usa essa estrutura).
- Textos alternativos / `aria-*` necessários: revisar `alt` de todas as imagens e `aria-label` de links só com ícone.
- Navegação por teclado: sem alteração.

## Critérios de aceite

- [ ] Respeita as camadas e regras de dependência do architecture.md
- [ ] Sem código duplicado; dados do negócio vêm de `site.ts`/`contact.ts`/`services.ts`
- [ ] Funções com até ~30 linhas, tipadas, sem `any`
- [ ] Conteúdo de SEO vindo de `src/data/seo.ts`
- [ ] `index.html` com canonical, `og:url`, `og:image`, Twitter Card e `meta robots`
- [ ] JSON-LD `LocalBusiness` válido no [Teste de resultados avançados](https://search.google.com/test/rich-results) e no validator.schema.org
- [ ] `robots.txt` e `sitemap.xml` em `public/` e presentes no `dist/` após o build
- [ ] HTML do `dist/index.html` contém o texto da home (prerender)
- [ ] Lighthouse (mobile): SEO ≥ 95, Performance ≥ 90, Acessibilidade ≥ 95
- [ ] Pendências novas (bairros atendidos, imagem OG, coordenadas) registradas no `TODO.md`
- [ ] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Alterar layout, cores, tipografia ou espaçamentos das seções.
- Reescrever os textos do site além de ajustes de headings/alt/palavras-chave aprovados.
- Criar novas páginas, rotas ou blog.
- Configurar domínio, hospedagem, HTTPS ou redirecionamentos no servidor.
- Criar/verificar contas reais no Google Search Console, Google Analytics ou Perfil da Empresa no Google (https://www.google.com/business/). Apenas documentar o passo a passo nas notas; o endereço e o telefone do perfil devem ser idênticos aos de `src/data/contact.ts` e do JSON-LD.
- Anúncios pagos (Google Ads) e link building.
- Mudar `src/components/`, `src/sections/` ou `src/hooks/` exceto para corrigir `alt`, headings ou atributos de imagem.

## Dependências

- `home-page/011` (montagem da home e SEO básico)
- Domínio definido: `https://www.roderoinformatica.com/` (região: São Paulo, SP). O redirecionamento de sem-`www` para `www` é feito na hospedagem (fora do escopo).

## Notas da implementação

A definir.
