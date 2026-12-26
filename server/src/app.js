const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const passport = require('passport');

const env = require('./config/env');
const routes = require('./routes');
const AppError = require('./utils/AppError');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

app.use(helmet());
app.use(cors({ origin: env.FRONTEND_URL, credentials: true }));
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
app.use(passport.initialize());

app.use(routes);

app.use((req, res, next) => {
  next(
    new AppError(`Rota não encontrado - ${req.method} ${req.originalUrl}`, 404)
  );
});

app.use(errorHandler);

module.exports = app;
