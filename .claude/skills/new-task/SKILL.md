---
name: new-task
description: Cria um novo arquivo de tarefa em docs/tasks/<feature>/ a partir do template. Use quando o usuário pedir para criar, registrar ou escrever uma tarefa, ticket, demanda ou card de uma feature.
argument-hint: descrição da tarefa
---

# Nova tarefa

## Instruções
Antes de rodar as instruções, altere o mode para /plan.

1. Leia `docs/tasks/_template.md`. Se não existir, pare e avise o usuário.
2. Defina a feature da tarefa:
   - Liste as pastas existentes em `docs/tasks/`.
   - Se alguma corresponder à feature descrita, reutilize-a.
   - Se nenhuma corresponder, crie uma nova pasta com nome em minúsculas,
     hífens e sem acentos (ex.: `login-google`) e avise o usuário
     que uma feature nova foi criada.
   - Se houver dúvida entre duas pastas, pergunte antes de criar.
3. Descubra o próximo número NNN: considere apenas os arquivos de
   `docs/tasks/<feature>/` cujo nome começa com três dígitos, e use o maior
   número + 1 (3 dígitos). Se a pasta estiver vazia, comece em 001.
4. Crie `docs/tasks/<feature>/NNN-descricao-curta.md`
   (minúsculas, hífens, sem acentos). Se o arquivo já existir,
   recalcule o número ou pergunte ao usuário. Nunca sobrescreva.
5. Preencha todas as seções do template com base na descrição do usuário
   e no código do projeto. O que não souber, marque como "A definir".
6. Em "Fora do escopo", liste explicitamente o que não deve ser alterado.
7. Não implemente nada. Ao final, mostre o caminho do arquivo e
   liste até 3 dúvidas que precisam de resposta.