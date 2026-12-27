const jwt = require('jsonwebtoken');

const env = require('../config/env');
const AppError = require('../utils/AppError');

function requireAuth(req, res, next) {
  const [scheme, token] = (req.headers.authorization || '').split(' ');

  if (scheme !== 'Bearer' || !token) {
    throw new AppError('Não autenticado.', 401);
  }

  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET, {
      algorithms: ['HS256'],
    });

    req.userid = payload.sub;
  } catch {
    throw new AppError('Token inválido ou expirado.', 401);
  }

  return next();
}

module.exports = requireAuth;
