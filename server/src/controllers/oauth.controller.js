const env = require('../config/env');
const { issueSession } = require('../services/token.service');

function loginErrorUlr(provider) {
  return `${env.FRONTEND_URL}/login?erro=${provider}`;
}

async function googleCallback(req, res) {
  await issueSession(res, req.user);

  return res.redirect(`${env.FRONTEND_URL}/auth/callback`);
}

function redirectOnError(provider) {
  // eslint-disable-next-line no-unused-vars
  return (err, req, res, next) => {
    console.error(err);
    return res.redirect(loginErrorUlr(provider));
  };
}

module.exports = { googleCallback, loginErrorUlr, redirectOnError };
