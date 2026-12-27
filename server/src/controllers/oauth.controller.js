const env = require('../config/env');
const msalClient = require('../config/msal');
const { issueSession } = require('../services/token.service');
const { findOrCreateOAuthUser } = require('../services/user.service');
const toOAuthProfile = require('../utils/microsoftProfile');
const { createState, isValidState } = require('../utils/oauthState');

const SUCCESS_URL = `${env.FRONTEND_URL}/auth/callback`;

const MICROSOFT_REDIRECT_URI = `${env.API_URL}/auth/microsoft/callback`;

const MICROSOFT_SCOPES = ['openid', 'profile', 'email'];

function loginErrorUlr(provider) {
  return `${env.FRONTEND_URL}/login?erro=${provider}`;
}

async function googleCallback(req, res) {
  await issueSession(res, req.user);

  return res.redirect(`${env.FRONTEND_URL}/auth/callback`);
}

async function microsoftStart(req, res) {
  const url = await msalClient.getAuthCodeUrl({
    scopes: MICROSOFT_SCOPES,
    redirectUri: MICROSOFT_REDIRECT_URI,
    state: createState(res),
    responseMode: 'query',
    prompt: 'select_account',
  });

  return res.redirect(url);
}

async function microsoftCallback(req, res) {
  if (!isValidState(req, res)) {
    return res.redirect(loginErrorUlr('microsoft'));
  }

  if (!req.query.code) {
    console.error('Login Microsoft recusado:', req.query.error);
    return res.redirect(loginErrorUlr('microsoft'));
  }

  const result = await msalClient.acquireTokenByCode({
    code: req.query.code,
    scopes: MICROSOFT_SCOPES,
    redirectUri: MICROSOFT_REDIRECT_URI,
  });

  msalClient.clearCache();

  const user = await findOrCreateOAuthUser(
    toOAuthProfile(result.idTokenClaims)
  );
  await issueSession(res, user);

  return res.redirect(SUCCESS_URL);
}

function redirectOnError(provider) {
  // eslint-disable-next-line no-unused-vars
  return (err, req, res, next) => {
    console.error(err);
    return res.redirect(loginErrorUlr(provider));
  };
}

module.exports = {
  googleCallback,
  microsoftStart,
  microsoftCallback,
  loginErrorUlr,
  redirectOnError,
};
