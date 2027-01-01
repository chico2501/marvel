---
name: commit-all
description: Atualiza o README, faz commit de tudo na branch atual e só depois faz merge na master e push apenas da master para o GitHub. Use somente quando o usuário chamar /commit-all.
argument-hint: "[mensagem do commit, opcional]"
disable-model-invocation: true
---

# Commit all: commitar na branch, fazer merge na master e enviar só a master

Ao chamar este comando, o usuário já autorizou o commit na branch atual, o merge na `master` e o push da `master`. Execute os passos em ordem, sem pedir confirmação entre eles, a não ser que uma regra mande parar.

**Ordem obrigatória:** primeiro o commit na branch atual; só depois o merge na `master`. Nunca faça commit direto na `master`. Só a `master` vai para o GitHub: a branch fica apenas no computador.

Rode **um comando por vez** no terminal, sem `&&` (não funciona no Windows PowerShell), e confira o resultado antes de seguir. Se um comando falhar, pare e explique o erro em português.

## 1. Conferir

1. Rode `git status` e `git branch --show-current`. Guarde o nome da branch: ela é a `<branch>` dos próximos passos.
2. Pare e avise o usuário se:
   - a branch for a `master` (sugira criar uma com `git switch -c feature/nome`);
   - o nome da branch vier vazio;
   - houver um merge ou rebase em andamento.

## 2. Commit na branch

1. Se não houver mudanças, pule para o passo 3.
2. Rode `git add -A`.
3. Rode `git diff --cached --stat` e `git diff --cached` para entender o que vai entrar.
4. Se aparecer um arquivo `.env` (o `.env.example` pode), uma senha real, uma chave ou um token, rode `git restore --staged .`, pare e avise. Não repita o segredo na resposta. Dados de teste do Postman, como `12345678`, podem entrar.
5. Revise o `README.md` com base no diff e altere só o que mudou:
   - **Tecnologias**: inclua as que passaram a ser usadas e remova as que saíram. Confira no `package.json` e no código: pacote instalado, mas sem uso, não entra.
   - **Instalação**: ajuste se mudaram comandos, pastas, pré-requisitos ou variáveis de ambiente.
   - **Updates**: adicione no topo uma linha `DD-MM-AAAA - descrição`, com a data de hoje, em português e curta. Se já houver uma linha de hoje, complete-a. Não apague as antigas. Pule esta parte se a mudança não for relevante para quem lê o README (ex.: só formatação).
   - Não recrie a seção Demo nem invente informações.
   - Se alterou o arquivo, rode `git add README.md`.
6. Escolha a mensagem:
   - se o usuário escreveu um texto depois de `/commit-all`, use esse texto;
   - senão, crie uma em português, curta, no formato `tipo: descrição`, com `feat`, `fix`, `refactor`, `docs` ou `chore`. Exemplo: `feat: adiciona access token e refresh token`.
7. Rode `git commit -m "<mensagem>"`.

## 3. Merge na master

1. Rode `git switch master`.
2. Rode `git pull --ff-only origin master`. Se falhar, rode `git switch <branch>`, pare e avise.
3. Rode `git merge --no-ff <branch> -m "merge: <branch> na master"`.
4. Se houver conflito, anote os arquivos com `git diff --name-only --diff-filter=U`, rode `git merge --abort` e `git switch <branch>`, pare e mostre a lista. Não resolva o conflito sozinho.

## 4. Push da master

1. Rode `git push origin master`.
2. Se o push falhar, não tente forçar. Rode `git switch <branch>` e avise que o merge está só no computador, ainda não no GitHub.

## 5. Finalizar

1. Rode `git switch <branch>` para voltar à branch de trabalho.
2. Responda com um resumo curto: mensagem do commit, o que mudou no README, branch mesclada e se o push da `master` deu certo.

## Nunca faça

- `git push --force`, `git reset --hard`, `git clean` ou `git commit --no-verify`.
- Push de outra branch que não seja a `master`.
- Apagar branches.
- Alterar o código (o `README.md` é a única exceção, no passo 2) para fazer o commit ou o merge passar.
