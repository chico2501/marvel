---
name: commit
description: Faz apenas o commit de tudo na branch atual, com mensagem automática, sem merge e sem push. Use somente quando o usuário chamar /commit.
argument-hint: "[mensagem do commit, opcional]"
disable-model-invocation: true
---

# Commit: salvar as mudanças na branch atual

Ao chamar este comando, o usuário já autorizou o commit. Execute os passos em ordem, sem pedir confirmação entre eles, a não ser que uma regra mande parar.

Rode **um comando por vez** no terminal, sem `&&` (não funciona no Windows PowerShell), e confira o resultado antes de seguir. Se um comando falhar, pare e explique o erro em português.

## 1. Conferir

1. Rode `git status` e `git branch --show-current`.
2. Pare e avise o usuário se:
   - não houver mudanças para commitar;
   - a branch for a `master` ou a `main` (sugira criar uma com `git switch -c feature/nome`);
   - o nome da branch vier vazio;
   - houver um merge ou rebase em andamento.

## 2. Commit

1. Rode `git add -A`.
2. Rode `git diff --cached --stat` e `git diff --cached` para entender o que vai entrar.
3. Se aparecer um arquivo `.env` (o `.env.example` pode), uma senha real, uma chave ou um token, rode `git restore --staged .`, pare e avise. Não repita o segredo na resposta. Dados de teste do Postman, como `12345678`, podem entrar.
4. Escolha a mensagem:
   - se o usuário escreveu um texto depois de `/commit`, use esse texto;
   - senão, crie uma a partir do diff, em português, curta, no formato `tipo: descrição`, com `feat`, `fix`, `refactor`, `docs` ou `chore`. Exemplo: `feat: adiciona login com Google`.
5. Rode `git commit -m "<mensagem>"`.

## 3. Finalizar

Responda com um resumo curto: branch, mensagem usada e quantidade de arquivos. Lembre que o commit está só no computador e que o `/commit-all` faz o merge na `master` e envia ao GitHub.

## Nunca faça

- `git push`, `git merge` ou troca de branch.
- `git commit --amend`, `git commit --no-verify`, `git reset --hard` ou `git clean`.
- Alterar o código para fazer o commit passar.
