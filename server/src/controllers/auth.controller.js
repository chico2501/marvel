const bcrypt = require('bcrypt');

const User = require('../models/User');
const AppError = require('../utils/AppError');
const toPublicUser = require('../utils/toPublicUser');

const {
  REFRESH_COOKIE_NAME,
  setRefreshCookie,
  clearRefreshCookie,
} = require('../utils/cookies');

const SALT_ROUNDS = 12;

const DUMMY_HASH = bcrypt.hashSync(
  'senha-falsa-so-para-igualar-o-tempo',
  SALT_ROUNDS
);

const INVALID_CREDENTIALS = 'E-mail ou senha inválidos';

const tokenService = require('../services/token.service');

async function register(req, res) {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email }).select('+passwordHash');

  if (existingUser) {
    throw new AppError(
      existingUser.passwordHash
        ? 'E-mail já cadastrado'
        : 'Entre com Google ou Microsoft e defina uma senha no seu perfil',
      409
    );
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const user = await User.create({
    name,
    email,
    passwordHash,
  });

  return res.status(201).json({ user: toPublicUser(user) });
}

async function login(req, res) {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+passwordHash');

  const hashToCompare = user?.passwordHash ?? DUMMY_HASH;
  const passwordMatches = await bcrypt.compare(password, hashToCompare);

  if (!user || !user.passwordHash || !passwordMatches) {
    throw new AppError(INVALID_CREDENTIALS, 401);
  }

  const session = await tokenService.issueSession(res, user);

  return res.status(200).json(session);
}

async function refresh(req, res) {
  const oldToken = req.cookies[REFRESH_COOKIE_NAME];
  if (!oldToken) {
    throw new AppError('Não autenticado.', 401);
  }

  try {
    const { user, token } = await tokenService.rotateRefreshToken(oldToken);
    setRefreshCookie(res, token);

    return res.status(200).json({
      accessToken: tokenService.signAccessToken(user),
      user: toPublicUser(user),
    });
  } catch (err) {
    if (err instanceof AppError) {
      clearRefreshCookie(res);
    }
    throw err;
  }
}

async function logout(req, res) {
  const token = req.cookies[REFRESH_COOKIE_NAME];
  if (token) {
    await tokenService.revokeRefreshToken(token);
  }

  clearRefreshCookie(res);

  return res.status(200).end();
}

async function me(req, res) {
  const user = await User.findById(req.userid).select('+passwordHash');

  if (!user) {
    throw new AppError('Não autenticado', 401);
  }

  return res.status(200).json({
    user: {
      ...toPublicUser(user),
      hasPassword: Boolean(user.passwordHash),
      providers: user.providers.map((item) => item.provider),
    },
  });
}

async function setPassword(req, res) {
  const passwordHash = await bcrypt.hash(req.body.password, SALT_ROUNDS);

  const result = await User.updateOne(
    {
      _id: req.userid,
      passwordHash: { $exists: false },
    },
    { passwordHash }
  );

  if (result.matchedCount === 0) {
    throw new AppError('Esta conta já tem uma senha', 409);
  }

  return res.status(204).end();
}

module.exports = {
  register,
  login,
  refresh,
  logout,
  me,
  setPassword,
};
