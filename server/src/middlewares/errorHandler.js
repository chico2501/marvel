const AppError = require('../utils/AppError');

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  if (err.type === 'entity.parse.failed') {
    return res
      .status(400)
      .json({ error: 'JSON inválido no corpo da requisição' });
  }

  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Corpo da requisição muito grande' });
  }

  if (err.code === 11000) {
    return res.status(409).json({ error: 'Registro já existe' });
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: 'Dados inválidos' });
  }

  console.error(err);

  return res.status(500).json({ error: 'Erro interno do servidor' });
}

module.exports = errorHandler;
