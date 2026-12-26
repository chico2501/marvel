const crypto = require('crypto');

const env = require('../config/env');

const STATE_COOKIE_NAME = 'oauthState';

const stateCookieOptions = {
  httpOnly: true,
  secure: env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/auth',
};

function createState(res) {
  const state = crypto.randomBytes(32).toString('hex');

  res.cookie(STATE_COOKIE_NAME, state, {
    ...stateCookieOptions,
    maxAge: 10 * 60 * 1000,
  }); // 10 minutes

  return state;
}

function isValidState(req, res) {
  const expected = req.cookies[STATE_COOKIE_NAME];
  res.clearCookie(STATE_COOKIE_NAME, stateCookieOptions);

  return Boolean(expected) && expected === req.query.state;
}

module.exports = { createState, isValidState };
