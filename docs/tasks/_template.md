# NNN: <Nome do componente>

> Crie as tasks com a skill `/new-task`, que gera `docs/tasks/<feature>/NNN-descricao-curta.md` a partir deste modelo.
> Apague as instruções entre `<>` e as seções que não se aplicarem.

## Status

- [ ] A fazer · [ ] Em andamento · [ ] Em revisão · [ ] Concluída

## Descrição

<O que é o componente e qual problema resolve no site. 1 a 3 frases.>

## Design de referência

- Imagem(ns): `references/<arquivo>.png`
- Trecho do design: <ex.: "card de serviço na seção Serviços">
- Observações: <detalhes que a imagem não deixa claro: hover, animações, estados>

## Camada e localização

Consulte [architecture.md](../../architecture.md).

- **Camada:** <domain | data | lib | hooks | ui | components | layout | sections | pages>
- **Caminho:** `src/<pasta>/<NomeDoComponente>/`
- **Arquivos previstos:**
  - `NomeDoComponente.tsx`
  - `index.ts`
  - <subcomponentes, se houver>

## Reutilização

- **Já existe algo parecido?** <sim/não; se sim, qual e por que não basta>
- **Componentes/hooks/utils que serão usados:** <ex.: `Button`, `Card`, `cn()`>
- **Novos componentes reutilizáveis que surgirão desta task:** <ex.: `Badge` em `ui/`>

## API (props)

```ts
type NomeDoComponenteProps = {
  // <prop>: <tipo>; <descrição>
}
```

- **Variantes:** <ex.: `variant: 'primary' | 'outline'`>
- **Tamanhos:** <ex.: `size: 'sm' | 'md' | 'lg'`>
- Aceita `className` e props nativas? <sim/não>

## Dados

- **Tipos em `src/domain/`:** <ex.: `Service`>
- **Conteúdo em `src/data/`:** <ex.: `services.ts`>
- Nenhum texto, link ou contato fixo dentro do componente.

## Comportamento e estados

- [ ] Padrão
- [ ] Hover / foco
- [ ] Ativo / selecionado
- [ ] Desabilitado
- [ ] Aberto / fechado (menus, modais)
- [ ] Vazio / carregando
- <outros>

## Responsividade

| Largura | Comportamento esperado |
|---|---|
| 360px (celular) | <ex.: 1 coluna, menu hambúrguer> |
| 768px (tablet) | <ex.: 2 colunas> |
| 1024px (notebook) | <ex.: 3 colunas> |
| 1440px (desktop) | <ex.: 4 colunas, largura máxima do container> |

## Acessibilidade

- Elemento semântico: <ex.: `article`, `nav`, `button`>
- Textos alternativos / `aria-*` necessários: <ex.: `aria-label` no botão de ícone>
- Navegação por teclado: <ex.: Esc fecha o menu, Tab percorre os links>

## Critérios de aceite

- [ ] Fiel ao design em `references/`
- [ ] Respeita as camadas e regras de dependência do architecture.md
- [ ] Sem código duplicado; reutiliza o que já existe
- [ ] Componente com até ~150 linhas e funções com até ~30 linhas
- [ ] Props tipadas, sem `any`
- [ ] Cores e fontes só via tokens do tema do Tailwind
- [ ] Conteúdo vindo de `src/data/`
- [ ] Responsivo em 360, 768, 1024 e 1440px
- [ ] Acessível (semântica, teclado, foco visível, contraste)
- [ ] `npm run lint` e `npm run build` sem erros
- <critérios específicos deste componente>

## Fora do escopo

- <o que NÃO deve ser feito nesta task>

## Dependências

- <tasks que precisam estar prontas antes, ex.: `ui/001-button`>

## Notas da implementação

<Preenchido ao concluir: decisões tomadas, divergências do design e o motivo, pendências.>
