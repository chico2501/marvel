// Servidor local que imita a API da Marvel usando json-server.
// As respostas vêm no envelope { data: { results: [...] } }, como na API original.
const path = require('path');
const jsonServer = require('json-server');

const PORT = process.env.MOCK_API_PORT || 3001;

const server = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, 'db.json'));

// defaults() já inclui CORS e serve arquivos estáticos: aqui, as capas em /images.
server.use('/images', jsonServer.defaults({ static: path.join(__dirname, 'images') }));
server.use(jsonServer.defaults({ static: path.join(__dirname, 'images') }));

// Ignora os parâmetros de autenticação da Marvel (ts, apikey, hash),
// senão o json-server os trataria como filtros.
server.use((req, res, next) => {
  delete req.query.ts;
  delete req.query.apikey;
  delete req.query.hash;
  next();
});

router.render = (req, res) => {
  const { data } = res.locals;
  const results = Array.isArray(data) ? data : [data];
  res.jsonp({ code: 200, status: 'Ok', data: { count: results.length, results } });
};

server.use(router);

server.listen(PORT, () => {
  console.log(`Mock da API da Marvel rodando em http://localhost:${PORT}`);
});
