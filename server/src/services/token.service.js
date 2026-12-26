const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const env = require('../config/env');
const RefreshToken = require('../models/RefreshToken');
const User = require('../models/User');
const AppError = require('../utils/AppError');
const toPublishUser = require('../utils/toPublicUser');
const { REFRESH_TOKEN_TTL_MS, setRefreshCookie } = require('../utils/cookies');

const ACCESS_TOKEN_TTL_MS = '15m';

const INVALID_SESSION = 'Sessão inválida ou expirada.';

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function signAccessToken(user) {
  return jwt.sign({ sub: user.id }, env.JWT_ACCESS_SECRET, {
    expiresIn: ACCESS_TOKEN_TTL_MS,
  });
}

async function issueRefreshToken(user) {
  const token = jwt.sign({ sub: user.id }, env.JWT_REFRESH_SECRET, {
    expiresIn: REFRESH_TOKEN_TTL_MS / 1000,
    jwtid: crypto.randomUUID(),
  });

  const record = await RefreshToken.create({
    user: user.id,
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_MS),
  });

  return { token, record };
}

async function rotateRefreshToken(oldToken) {
  let payload;

  try {
    payload = jwt.verify(oldToken, env.JWT_REFRESH_SECRET, {
      algorithms: ['HS256'],
    });
  } catch {
    throw new AppError(INVALID_SESSION, 401);
  }

  const oldRecord = await RefreshToken.findOneAndUpdate(
    { tokenHash: hashToken(oldToken), revokedAt: null },
    { revokedAt: new Date() }
  );

  if (!oldRecord) {
    await RefreshToken.updateMany(
      { user: payload.sub, revokedAt: null },
      { revokedAt: new Date() }
    );
    throw new AppError(INVALID_SESSION, 401);
  }

  const user = await User.findById(oldRecord.user);
  if (!user) {
    throw new AppError(INVALID_SESSION, 401);
  }

  const { token, record } = await issueRefreshToken(user);

  await RefreshToken.updateOne(
    { _id: oldRecord.id },
    { replacedBy: record.id }
  );

  return { user, token };
}

async function revokeRefreshToken(token) {
  await RefreshToken.updateOne(
    { tokenHash: hashToken(token), revokedAt: null },
    { revokedAt: new Date() }
  );
}

async function revokeAllRefreshTokens(userId) {
  await RefreshToken.updateMany(
    { user: userId, revokedAt: null },
    { revokedAt: new Date() }
  );
}

async function issueSession(res, user) {
  const { token } = await issueRefreshToken(user);
  setRefreshCookie(res, token);

  return { accessToken: signAccessToken(user), user: toPublishUser(user) };
}

module.exports = {
  signAccessToken,
  issueRefreshToken,
  rotateRefreshToken,
  revokeRefreshToken,
  revokeAllRefreshTokens,
  issueSession,
};
