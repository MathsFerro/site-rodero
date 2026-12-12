# TODO

Pendências de conteúdo da Rodero. As informações já confirmadas ficam em [info.md](info.md). Enquanto não chegam, o site usa **placeholders** em `src/data/` (nunca dentro dos componentes), marcados com `// TODO: ver TODO.md`.

## Identidade visual
- [ ] Logo (SVG de preferência; versões para fundo claro e escuro)
- [ ] Favicon
- [ ] Validar a paleta e as fontes definidas em `docs/tasks/home-page/002-design-system-e-componentes-base.md`

## Contato
- [x] Telefone: (11) 9 9187-4978
- [x] WhatsApp: (11) 9 9187-4978 (wa.me/5511991874978)
- [x] E-mail: roberto@roderoinformatica.com
- [x] Endereço (Av. Doutor Eduardo Cotching, 1119 - Vila Formosa) e mapa na seção "Como chegar?"
- [x] Complemento (Loja 01) e CEP (03356-000) confirmados
- [ ] Chave da Google Maps Embed API (`VITE_GOOGLE_MAPS_API_KEY` no `.env`; ver `.env.example`). Sem ela, o mapa usa o embed público
- [x] Horário de atendimento: seg. a sex. 8h30 às 18h · sáb. 9h às 12h
- [x] Instagram: https://www.instagram.com/tecnicorodero/
- [ ] Facebook (ou remover o ícone do site, se não houver página)

## Atendimento
- [ ] Valor do orçamento e se ele é abatido do serviço quando o cliente aprova o conserto (ver [info.md](info.md))

## Conteúdo
- [ ] Textos do hero (um por slide do carrossel)
- [ ] Texto "Sobre a Rodero" (história, diferenciais, tempo de mercado)
- [ ] Descrição de cada serviço (computadores, notebooks, impressoras, limpeza, formatação, troca de peças e outros)
- [ ] Texto das faixas de chamada (orçamento e CTA)
- [ ] Title e meta description para SEO

## Imagens
- [ ] Fotos para os slides do hero
- [ ] Foto da loja/equipe ou de serviço para a seção Sobre
- [ ] Imagem de fundo da faixa de chamada
- [ ] Imagem para compartilhamento (Open Graph, 1200×630)

## Publicação
- [x] Domínio: roderoinformatica.com
- [x] Hospedagem: Vercel (plano gratuito, conta do desenvolvedor)
- [ ] Configurar o domínio no Vercel e o DNS no registrador (ver `docs/tasks/deploy/001-publicar-site-no-vercel.md`)
- [ ] ID de medição do Google Analytics 4 (formato `G-XXXXXXXXXX`), criado em analytics.google.com com a conta Google da Rodero; configurar como `VITE_GA_MEASUREMENT_ID` no Vercel (ver `docs/tasks/analytics/001-configurar-google-analytics.md`)

## SEO

- [ ] Imagem de compartilhamento definitiva (`public/og-image.png`, 1200×630); a atual é um placeholder
- [ ] Bairros atendidos e coordenadas (latitude/longitude) para os dados estruturados (`src/data/seo.ts`)
- [ ] Verificar o domínio no Google Search Console e enviar `https://www.roderoinformatica.com/sitemap.xml`
- [ ] Criar/reivindicar o Perfil da Empresa no Google (endereço, telefone e horário idênticos aos do site)
- [ ] Depois do deploy, validar o JSON-LD em https://search.google.com/test/rich-results e medir o Lighthouse mobile
