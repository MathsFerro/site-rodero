# 010: Rodapé (Footer)

## Status

- [ ] A fazer · [ ] Em andamento · [x] Em revisão · [ ] Concluída

## Descrição

Rodapé escuro em colunas: sobre a Rodero (logo + frase), links rápidos, serviços, contato; abaixo, linha com copyright e redes sociais.

## Design de referência

- Imagem(ns): `references/refsitecompleto1.jpg` (3 colunas + redes) e `references/refcompleto2jpg.jpg` (4 colunas em fundo escuro).
- Observações: fundo `ink`; títulos das colunas em `accent` ou `primary-soft` (decidir validando contraste); texto `muted` claro.

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** components/layout
- **Caminho:** `src/components/layout/Footer/`
- **Arquivos previstos:** `Footer.tsx`, `FooterColumn.tsx`, `index.ts`

## Reutilização

- **Já existe algo parecido?** Sim: `Logo`, `NavLinks` (vertical) e `SocialLinks` da task 003; `ContactLink` da task 003.
- **Componentes/hooks/utils que serão usados:** `Container`, `Logo`, `NavLinks`, `SocialLinks`, `ContactLink`.
- **Novos reutilizáveis:** `FooterColumn` (título + conteúdo).

## API (props)

```ts
type FooterProps = {
  navigation: NavItem[];
  services: Service[];
  contact: ContactInfo;
};

type FooterColumnProps = {
  title: string;
  children: React.ReactNode;
};
```

- O Footer recebe os dados por props; quem lê `src/data/` é a página/layout raiz.

## Dados

- Reaproveita `src/data/navigation.ts`, `services.ts` e `contact.ts`. Nenhum dado novo, exceto o texto curto "sobre" em `src/data/about.ts`.
- Ano do copyright calculado em tempo de execução.

## Comportamento e estados

- [ ] Hover / foco nos links

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px | Colunas empilhadas; copyright e redes centralizados |
| 768px | 2 colunas |
| 1024px | 4 colunas |
| 1440px | Igual, dentro do `Container` |

## Acessibilidade

- `footer`; navegação do rodapé com `nav aria-label="Rodapé"`.
- Links de redes com `aria-label`.
- Contraste AA em fundo escuro.

## Critérios de aceite

- [ ] Fiel à estrutura das referências, com a paleta da task 002
- [x] Respeita as camadas e regras de dependência do architecture.md
- [x] Reutiliza `Logo`, `NavLinks`, `SocialLinks` e `ContactLink` (sem duplicar)
- [x] Props tipadas, sem `any`
- [ ] Responsivo em 360, 768, 1024 e 1440px
- [x] `npm run lint` e `npm run build` sem erros

## Fora do escopo

- Newsletter (presente na referência).

## Dependências

- `home-page/003-topbar-e-header`
- `home-page/007-secao-servicos` (`Service`, `src/data/services.ts`)

## Notas da implementação

- Recebe tudo por props (`App.tsx` lê `src/data/`); títulos das colunas em `src/data/footer.ts`.
- Coluna de contato reutiliza `contactChannels` e `ContactLink`.

**Pendente de validação no navegador:** fidelidade visual, responsividade (360/768/1024/1440), contraste e navegação por teclado (critérios desmarcados acima).
