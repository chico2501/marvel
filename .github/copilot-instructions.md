# Instruções do projeto para o GitHub Copilot

Monorepo com duas pastas independentes, cada uma com o seu próprio `package.json`:

- `server/`: API em Node.js + Express 5 + MongoDB (Mongoose)
- `front/`: app React 17 (Create React App / react-scripts 4), migrando aos poucos de JavaScript para TypeScript

Idioma: mensagens de erro, logs e comentários em **português**. Nomes de variáveis, funções e arquivos em **inglês**.

## Estilo geral

- Prettier: aspas simples, `trailingComma: "es5"`, indentação de 2 espaços.
- ESLint com Airbnb + Prettier, nos dois lados.
- Prefira `async/await` a `.then()`.

## Backend (`server/`)

- **CommonJS**: use `require` / `module.exports`, nunca `import` / `export`.
- Variáveis de ambiente: **sempre** venham de `require('./config/env')` (validadas com Zod e congeladas). Não leia `process.env` direto em outros arquivos. Uma variável nova precisa entrar no schema de `config/env.js` e no `.env.example`.
- Erros: lance `new AppError('mensagem', statusCode)` (`utils/AppError.js`). Quem responde é o middleware `middlewares/errorHandler.js`, sempre no formato `{ error: 'mensagem' }`. Não monte respostas de erro nas rotas.
- No Express 5, erros de handlers `async` vão automaticamente para o `errorHandler`: não use `try/catch` só para chamar `next(err)`.
- Rotas: use `Router()` do Express, registradas em `routes/index.js`.
- Valide `body`, `params` e `query` com **Zod**.
- Autenticação: JWT (access token + refresh token, com secrets diferentes), cookies via `cookie-parser`, SSO com Google (passport-google-oauth20) e Microsoft (@azure/msal-node). Hash de senha com `bcrypt`.
- Segurança: `helmet`, `cors` restrito a `FRONTEND_URL`, `express-rate-limit` nas rotas de autenticação. Nunca devolva senha, hash ou token em logs ou respostas.
- Models do Mongoose: um arquivo por model, nome no singular e em PascalCase (ex.: `User.js`).

## Frontend (`front/`)

- React 17 com componentes funcionais e hooks. Não use componentes de classe.
- Código novo em **TypeScript** (`.tsx` / `.ts`), com tipos para props. Arquivos `.js` antigos continuam funcionando.
- Rotas com `react-router-dom` **v5** (`Switch`, `Route`, `useHistory`). Não use a API da v6.
- Chamadas HTTP passam pela instância do axios em `src/services/api.js`.
- Estilos com **Tailwind CSS 3**, com as classes no `className`. Não crie arquivos SCSS. Cores do projeto ficam em `tailwind.config.js`; `src/styles/output.css` é gerado, não edite. Cada componente fica na sua pasta em `src/components/<Nome>/`.
- Estado global com a Context API do React (ex.: `src/context/AuthContext.tsx`).
