// Configuração do ESLint só para o back-end (Node).
// `root: true` faz o ESLint NÃO herdar o .eslintrc.js da raiz,
// que é voltado para o React (navegador, JSX, babel-eslint).
module.exports = {
  root: true,
  env: {
    node: true, // libera globais do Node: require, module, process, __dirname...
    es2021: true,
  },
  // airbnb-base = regras do Airbnb sem as partes de React.
  // prettier = desliga as regras de estilo que conflitam com o Prettier.
  extends: ['airbnb-base', 'prettier'],
  plugins: ['prettier'],
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'script', // CommonJS (require/module.exports)
  },
  rules: {
    'prettier/prettier': 'error',
    'no-console': 'off', // console.log é útil para logs do servidor
  },
};
