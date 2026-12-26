const passport = require('passport');
const { Strategy: GoogleStrategy } = require('passport-google-oauth20');

const env = require('./env');
const { createState, isValidState } = require('../utils/oauthState');
const { findOrCreateOAuthUser } = require('../services/user.service');

const cookieStateStore = {
  store(req, callback) {
    callback(null, createState(req.res));
  },
  verify(req, state, callback) {
    callback(null, isValidState(req, req.res), { message: 'State inválido' });
  },
};

passport.use(
  new GoogleStrategy(
    {
      clientID: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      callbackURL: `${env.API_URL}/auth/google/callback`,
      scope: ['openid', 'email', 'profile'],
      store: cookieStateStore,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const googleEmail = profile.emails?.[0];

        const user = await findOrCreateOAuthUser({
          provider: 'google',
          providerId: profile.id,
          email: googleEmail?.value,
          emailVerified: googleEmail?.verified === true,
          name: profile.displayName,
          avatarUrl: profile.photos?.[0]?.value,
        });

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

module.exports = passport;
