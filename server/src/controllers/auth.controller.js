const bcrypt = require('bcryptjs');

const User = require('../models/user.model');
const AppError = require('../utils/appError');

const SALT_ROUNDS = 12;

const DUMMY_HASH = bcrypt.hashSync(
  'senha-falsa-so-para-igualar-o-tempo',
  SALT_ROUNDS
);

const INVALID_CREDENTIALS = 'E-mail ou senja inválidos';

function toPublicUser(user) {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    avatarUrl: user.avatarUrl ?? null,
    emailVerified: user.emailVerified,
  };
}

async function register(req, res) {
  const { name, email, password } = req.body;

  const alreadyExists = await User.exists({ email });
  if (alreadyExists) {
    throw new AppError('E-mail já cadastrado', 409);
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

  return res.status(200).json({ user: toPublicUser(user) });
}

module.exports = {
  register,
  login,
};
