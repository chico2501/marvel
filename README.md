# Projeto LOL

Catálogo de campeões do League of Legends. Os dados ficam no MongoDB e são importados com `npm run import:champions`, dentro de `server/`.

### Tecnologias

**Front-end (`front/`):** React 17, JavaScript e TypeScript, Tailwind CSS 3, React Router 5 e Axios.

**Back-end (`server/`):** Node.js, Express 5, MongoDB com Mongoose e Zod.

**Autenticação:** JWT (access e refresh token), login com Google (Passport) e com Microsoft (MSAL), senhas com bcrypt.

**Testes (`front/`):** Jest e React Testing Library.

### Instalação

Pré-requisitos: MongoDB rodando em `localhost:27017`, Node.js 16 para o `front/` e uma versão atual do Node.js para o `server/`.

1 - Clone o repositório em uma pasta.

2 - Em `server/` e em `front/`, copie o `.env.example` para `.env` e preencha os valores.

3 - Execute o comando "npm install" em cada uma das duas pastas.

4 - Em `server/`, execute "npm run import:champions" para importar os campeões e "npm run dev" para iniciar a API.

5 - Em `front/`, em outro terminal, execute "npm start".

6 - Para rodar os testes do front-end, execute "npm test" em `front/`.

### Updates

02-01-2027 - Listagem dos campeões na página inicial, com busca por nome.

01-01-2027 - Página de perfil, com definição de senha, e logout no cabeçalho. Remoção do Redux e do Immer, que não eram usados. Testes unitários no front-end. Remoção do envio de e-mail (EmailJS) e do modal de detalhes.

30-12-2026 - Telas de login e cadastro, rotas privadas e migração dos estilos de SASS para Tailwind CSS.

27-12-2026 - Projeto renomeado para Projeto LOL e importação de campeões.

26-12-2026 - Login com Google e Microsoft.

25-12-2026 - Autenticação com JWT (access e refresh token).

12-03-2021 - Correção do bug da seleção do comics e inclusão da font Roboto.

11-03-2021 - Correção da autenticação de envio de e-mail no EmailJS.
