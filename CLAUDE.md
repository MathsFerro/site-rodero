# CLAUDE.md

Este arquivo orienta o Claude Code (claude.ai/code) ao trabalhar neste repositório.

## Sobre o projeto

Site institucional da **Rodero**, uma assistência técnica de informática.

### Serviços oferecidos
- **Consertos:** Computadores, Notebooks e Impressoras
- **Serviços:** Limpeza, Formatação, Troca de peças, entre outros

### Objetivo do site
- Apresentar a empresa e seus serviços
- Facilitar o contato com clientes (WhatsApp, telefone, formulário, localização)
- Transmitir confiança e profissionalismo

## Arquitetura

**Leia [.claude/docs/architecture.md](.claude/docs/architecture.md) antes de criar ou alterar código.** Lá estão as camadas, a estrutura de pastas, as regras de dependência e as práticas de Clean Code do projeto.

Em resumo: tudo deve ser componentizável e reutilizável, sem código duplicado e sem arquivos enormes.

## Stack

- **React** (com **Vite** como bundler) + **TypeScript**
- **Tailwind CSS** para estilização (`clsx` + `tailwind-merge` para combinar classes)
- **React Router** para navegação entre páginas (se houver mais de uma)
- **lucide-react** para ícones
- **ESLint** + **Prettier** para padronização de código

## Design / Referências

- A pasta [`references/`](references/) contém os arquivos `.png` com o design do site.
- **Sempre consulte as imagens em `references/` antes de criar ou alterar qualquer tela ou componente**, e siga fielmente layout, cores, tipografia e espaçamentos.
- Quando houver dúvida entre o design e uma decisão técnica, priorize o design e sinalize a divergência.

## Responsividade

- O site deve ser **totalmente responsivo** em todas as telas (celular, tablet, notebook e desktop).
- Abordagem **mobile-first**: estilos base para celular, depois `sm:`, `md:`, `lg:`, `xl:`, `2xl:`.
- Testar no mínimo em larguras de 360px, 768px, 1024px e 1440px.
- Menu de navegação deve virar menu hambúrguer em telas pequenas.
- Imagens devem ser responsivas e otimizadas (preferir `.webp`, usar `loading="lazy"` quando fizer sentido).

## Comandos

```bash
npm install       # Instalar dependências
npm run dev       # Servidor de desenvolvimento
npm run build     # Build de produção
npm run preview   # Visualizar o build
npm run lint      # Verificar o código
```

## Conteúdo, acessibilidade e SEO

- Conteúdo do site (textos, nomes de serviços) em **português do Brasil**.
- Acessibilidade: HTML semântico (`header`, `nav`, `main`, `section`, `footer`), `alt` em imagens, contraste adequado e navegação por teclado.
- SEO: `<title>`, meta description e tags Open Graph configurados no `index.html`.
