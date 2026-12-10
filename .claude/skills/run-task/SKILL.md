---
name: run-task
description: Executa uma tarefa de docs/tasks/ seguindo o plano e os critérios de aceite. Use quando o usuário pedir para executar, implementar ou começar uma tarefa já criada.
argument-hint: caminho do arquivo da tarefa
---

# Executar tarefa

## Instruções
Antes de iniciar, rode a SKILL de /auto-commit.

1. Leia o arquivo da tarefa indicado. Se nenhum caminho for informado,
   liste as tarefas em `docs/tasks/` e pergunte qual executar.
2. Se houver itens "A definir" ou dúvidas em aberto que bloqueiam o trabalho,
   pare e pergunte antes de continuar.
3. Proponha um plano curto: arquivos que serão alterados e como será
   a verificação. Aguarde a aprovação do usuário antes de editar qualquer arquivo.
4. Implemente apenas o que está nos requisitos. Respeite "Fora do escopo".
   Se precisar sair do escopo, pare e pergunte.
5. Rode os testes/lint/build definidos no CLAUDE.md e mostre o resultado.
6. Atualize o arquivo da tarefa: marque os critérios de aceite cumpridos
   e registre decisões em "Notas / decisões".
7. Não faça commit. Ao final, resuma o que mudou e o que ficou pendente.