const User = require('../models/User');
const AppError = require('../utils/AppError');
const { revokeAllRefreshTokens } = require('./token.service');

async function findOrCreateOAuthUser({
  provider,
  providerId,
  email,
  emailVerified,
  name,
  avatarUrl,
}) {
  const linkedUser = await User.findOne({
    providers: { $elemMatch: { provider, providerId } },
  });

  if (linkedUser) {
    return linkedUser;
  }

  if (!email || !emailVerified) {
    throw new AppError('E-mail nâo verificado pelo provedor', 403);
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    const update = {
      $push: { providers: { provider, providerId } },
      $set: { emailVerified: true },
    };

    if (avatarUrl && !existingUser.avatarUrl) {
      update.$set.avatarUrl = avatarUrl;
    }

    if (!existingUser.emailVerified) {
      update.$unset = { passwordHash: 1 };
      await revokeAllRefreshTokens(existingUser.id);
    }

    return User.findByIdAndUpdate(existingUser.id, update, {
      returnDocument: 'after',
    });
  }

  return User.create({
    email,
    name,
    avatarUrl,
    emailVerified: true,
    providers: { provider, providerId },
  });
}

module.exports = { findOrCreateOAuthUser };
