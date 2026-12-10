# 002: Adicionar Vercel Analytics

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Integrar o Vercel Web Analytics ao site para medir visitas, páginas vistas, origem do tráfego e dispositivos dos clientes da Rodero. A integração usa o pacote oficial `@vercel/analytics` e só coleta dados quando o site está publicado no Vercel.

## Design de referência

- Imagem(ns): não se aplica (integração sem interface visual).
- Observações: se for decidido exibir um aviso de cookies/consentimento (LGPD), ele vira uma task própria com design.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** app (inicialização)
- **Caminho:** `src/app/`
- **Arquivos previstos:**
  - `package.json` / `package-lock.json`: dependência `@vercel/analytics`
  - `src/app/App.tsx` (ou `src/main.tsx`): renderizar `<Analytics />` de `@vercel/analytics/react` uma única vez, na raiz da aplicação. Local exato: A definir na implementação (preferir `App.tsx`, que já monta o layout global)

## Reutilização

- **Já existe algo parecido?** Não há analytics implementado. Existe a task [001-configurar-google-analytics](001-configurar-google-analytics.md) (GA4), ainda não feita. **As duas ferramentas vão funcionar juntas**: o Vercel Analytics mede visitas e o GA4 mede os eventos de contato. Uma não pode interferir na outra.
- **Componentes/hooks/utils que serão usados:** nenhum.
- **Novos componentes reutilizáveis que surgirão desta task:** nenhum.

## API (props)

Não se aplica: o componente `<Analytics />` é usado sem props (configuração padrão). Opções como `mode` ou `beforeSend`: A definir, só se necessário.

## Dados

- **Tipos em `src/domain/`:** nenhum.
- **Conteúdo em `src/data/`:** nenhum.
- **Configuração:** nenhuma variável de ambiente necessária; o Analytics é ativado no painel do projeto no Vercel (aba "Analytics" → "Enable"), na conta Vercel do desenvolvedor.
- **Plano:** usar só o que é gratuito no plano Hobby do Vercel. Nada que exija plano pago.

## Comportamento e estados

- [ ] Em desenvolvimento (`npm run dev`), nenhum dado é enviado (comportamento padrão do pacote em modo dev)
- [ ] Em produção no Vercel, cada visita registra um page view no painel
- [ ] Fora do Vercel (ex.: `npm run preview` local), o site funciona normalmente, sem erros que quebrem a página
- [ ] O script é carregado sem atrasar a renderização da página
- [ ] Convive com o GA4 (task 001), sem conflito de scripts nem eventos duplicados

## Responsividade

Não se aplica (sem interface). A coleta deve funcionar igual em celular, tablet e desktop.

## Acessibilidade

Não se aplica. A integração não pode alterar a semântica, o foco nem o comportamento de links e formulários.

## Critérios de aceite

- [x] `@vercel/analytics` instalado como dependência
- [x] `<Analytics />` montado uma única vez na raiz da aplicação
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] Nenhuma alteração visual no site
- [ ] Web Analytics ativado no painel do projeto no Vercel (pendente: ação manual no painel)
- [ ] Visitas aparecem no painel do Vercel Analytics após o deploy (pendente: depende do deploy)
- [x] Nenhum recurso que exija plano pago do Vercel
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Alterar layout, cores, textos ou estilos de qualquer seção ou componente
- Alterar `index.html` (meta tags de SEO/Open Graph ficam como estão)
- Google Analytics / GA4 (task [001](001-configurar-google-analytics.md)); os eventos de contato ficam no GA4
- Eventos customizados do Vercel (`track()`), porque exigem plano pago
- Qualquer recurso pago do Vercel
- Vercel Speed Insights (se desejado, será outra task)
- Banner de cookies / tela de consentimento
- Adicionar React Router ou rastreamento de mudança de rota (o site tem uma página só)
- Configuração do projeto e do deploy no Vercel (task `deploy/001`)

## Dependências

- [deploy/001-publicar-site-no-vercel](../deploy/001-publicar-site-no-vercel.md): o Analytics só coleta dados com o site publicado no Vercel

## Notas da implementação

- Instalado `@vercel/analytics@^2.0.1`.
- `<Analytics />` (de `@vercel/analytics/react`) renderizado uma vez em `src/app/App.tsx`, logo após o `FloatingWhatsApp`. Ficou em `App.tsx`, e não em `main.tsx`, porque é ali que o layout global é montado.
- Sem props: configuração padrão. Em dev o pacote não envia dados. Em produção carrega `/_vercel/insights/script.js` (confirmado no bundle), servido pelo Vercel.
- Nenhum `track()` customizado (exige plano pago). Os eventos de contato ficam no GA4 (task 001).
- `npm run lint` e `npm run build` sem erros.
- **Pendente (manual):** depois do deploy, ativar "Analytics" no painel do projeto no Vercel e conferir se as visitas aparecem.
