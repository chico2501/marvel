const { rateLimit } = require('express-rate-limit');

const env = require('../config/env');

const isProduction = env.NODE_ENV === 'production';

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: isProduction ? 10 : 100, // Produção: 10 por IP; dev: 100, para rodar a coleção do Postman.
  standardHeaders: 'draft-8',
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: { error: 'Muitas tentativas, tente novamente mais tarde.' },
});

module.exports = { authLimiter };
