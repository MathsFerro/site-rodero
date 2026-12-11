# 001: Publicar o site no Vercel

## Status

- [ ] A fazer · [x] Em andamento · [ ] Em revisão · [ ] Concluída

## Descrição

Publicar o site da Rodero (aplicação Vite estática) no Vercel, no domínio `roderoinformatica.com`, conectado ao repositório GitHub `MathsFerro/site-rodero`. A branch `master` gera o deploy de produção automaticamente, e cada branch/PR gera uma URL de preview.

## Design de referência

- Imagem(ns): não se aplica (configuração de hospedagem, sem interface nova).
- Observações: o site publicado deve ficar idêntico ao que roda em `npm run preview`.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** configuração do projeto (sem código React)
- **Caminho:** raiz do repositório + painel do Vercel
- **Arquivos previstos:**
  - `vercel.json`: só se necessário (ex.: headers de cache para assets, redirects). Por padrão, o preset Vite do Vercel basta
  - `TODO.md`: marcar a hospedagem como Vercel na seção "Publicação" (o domínio já está marcado)
  - `.env.example`: revisar se documenta todas as variáveis que precisam ir para o painel

## Reutilização

- **Já existe algo parecido?** Não. Não há configuração de deploy no projeto (`TODO.md` lista "Hospedagem: A definir").
- **Componentes/hooks/utils que serão usados:** `src/lib/env.ts` lê as variáveis `VITE_*` que precisam ser cadastradas no Vercel.
- **Novos componentes reutilizáveis que surgirão desta task:** nenhum.

## API (props)

Não se aplica.

## Dados

- **Configuração do projeto no Vercel:**
  - Framework preset: Vite
  - Build command: `npm run build`
  - Output directory: `dist`
  - Install command: `npm install` (padrão)
  - Versão do Node: A definir (compatível com Vite 8)
- **Variáveis de ambiente (Production e Preview):**
  - `VITE_GOOGLE_MAPS_API_KEY`: opcional; sem ela o mapa usa o embed público (ver `TODO.md`)
  - `VITE_GA_MEASUREMENT_ID`: só quando a task `analytics/001` for feita
- **Conta:** a conta Vercel do desenvolvedor, no plano gratuito (Hobby). Nada que exija plano pago.
- **Domínio próprio:** `roderoinformatica.com`
  - Adicionar `roderoinformatica.com` e `www.roderoinformatica.com` ao projeto no Vercel; qual é o principal e qual redireciona: A definir (sugestão: sem `www` como principal)
  - Criar no registrador os registros DNS que o Vercel indicar (A/CNAME), ou apontar os nameservers para o Vercel
  - Onde o domínio está registrado e quem tem acesso ao DNS: A definir
  - Cuidado: o e-mail `roberto@roderoinformatica.com` usa o mesmo domínio. Mexer só nos registros do site e **não** alterar os registros MX/TXT do e-mail

## Comportamento e estados

- [ ] Push na `master` gera deploy de produção automaticamente
- [ ] Push em outras branches / PRs gera deploy de preview com URL própria
- [ ] Build com erro não substitui a versão em produção
- [ ] Site servido com HTTPS (certificado automático do Vercel)
- [ ] `http://roderoinformatica.com` redireciona para `https://`, e `www` e sem `www` levam ao mesmo endereço
- [ ] E-mail `@roderoinformatica.com` continua funcionando depois da mudança de DNS
- [ ] Fontes, imagens e ícones carregam corretamente (caminhos relativos ao `dist`)
- [ ] Mapa, links de WhatsApp, telefone, e-mail e Instagram funcionando na URL publicada

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px (celular) | Igual ao `npm run preview` local, menu hambúrguer |
| 768px (tablet) | Igual ao `npm run preview` local |
| 1024px (notebook) | Igual ao `npm run preview` local |
| 1440px (desktop) | Igual ao `npm run preview` local |

## Acessibilidade

Não se aplica (sem mudança de interface). O site publicado deve manter a semântica e a navegação por teclado já existentes.

## Critérios de aceite

- [ ] Projeto criado no Vercel e conectado ao repositório GitHub
- [ ] `npm run lint` e `npm run build` sem erros localmente e no build do Vercel (local: ok; Vercel: pendente)
- [ ] Site acessível em `https://roderoinformatica.com` (e no `www`)
- [ ] Projeto no plano gratuito do Vercel, sem nenhum recurso pago
- [ ] Variáveis de ambiente cadastradas no painel, nunca commitadas (`.env` continua fora do git)
- [ ] Deploy de preview funcionando em PR
- [ ] Site publicado conferido em 360, 768, 1024 e 1440px
- [x] `TODO.md` atualizado com a hospedagem

## Fora do escopo

- Alterar layout, cores, textos, componentes ou estilos do site
- Vercel Analytics (task [analytics/002](../analytics/002-adicionar-vercel-analytics.md)) e Google Analytics (task [analytics/001](../analytics/001-configurar-google-analytics.md))
- Ajustes de SEO, `index.html` e Open Graph, inclusive `og:url`/canonical com o domínio (task `seo/001`)
- Compra/renovação do domínio e qualquer mudança nos registros de e-mail (MX/TXT)
- Recursos pagos do Vercel
- Pipelines extras de CI (ex.: GitHub Actions)
- Speed Insights, Edge Functions ou qualquer backend

## Dependências

- `home-page/011-montagem-da-home-e-seo`: home completa antes do deploy de produção
- Conta Vercel do desenvolvedor com acesso ao repositório GitHub
- Acesso ao painel DNS do registrador de `roderoinformatica.com`

## Notas da implementação

- Sem `vercel.json`: o preset Vite do Vercel já detecta build (`npm run build`) e saída (`dist`). Não há rotas client-side (sem React Router), então não precisa de rewrites.
- `.env.example` revisado: já documenta `VITE_GOOGLE_MAPS_API_KEY`. `VITE_GA_MEASUREMENT_ID` entra com a task `analytics/001`.
- `TODO.md`: hospedagem marcada como Vercel e adicionada a pendência de configuração do domínio/DNS.

### Passo a passo (manual, na conta Vercel do desenvolvedor)

1. Em vercel.com → **Add New → Project**, importar o repositório GitHub `MathsFerro/site-rodero`.
2. Conferir o preset **Vite**, o build `npm run build` e a saída `dist`. Production branch: `master`.
3. Em **Settings → Environment Variables**, cadastrar `VITE_GOOGLE_MAPS_API_KEY` (Production e Preview), se houver chave. Restringir a chave no Google Cloud a `roderoinformatica.com/*` e `*.vercel.app/*`.
4. **Deploy** e conferir a URL `*.vercel.app` em 360, 768, 1024 e 1440px.
5. Em **Settings → Domains**, adicionar `roderoinformatica.com` e `www.roderoinformatica.com`. Escolher o principal (sugestão: sem `www`) e deixar o outro redirecionando.
6. No registrador do domínio, criar **só** os registros que o Vercel indicar (A para a raiz, CNAME para `www`). **Não** alterar MX/TXT do e-mail. Evitar trocar os nameservers, porque isso pode derrubar o e-mail se os registros não forem copiados.
7. Esperar a propagação. Conferir HTTPS, o redirecionamento de `http`/`www` e enviar um e-mail de teste para `roberto@roderoinformatica.com`.
8. Na aba **Analytics** do projeto, clicar em **Enable** (task `analytics/002`).

### Pendências
- Todos os passos acima (ações no painel do Vercel e no registrador).
- Definir o domínio principal (com ou sem `www`) e o registrador/acesso ao DNS.
