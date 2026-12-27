const { Router } = require('express');

const passport = require('../config/passport');
const {
  register,
  login,
  refresh,
  logout,
  me,
  setPassword,
} = require('../controllers/auth.controller');

const {
  googleCallback,
  microsoftStart,
  microsoftCallback,
  loginErrorUlr,
  redirectOnError,
} = require('../controllers/oauth.controller');
const validate = require('../middlewares/validate');
const requireAuth = require('../middlewares/requireAuth');
const { authLimiter } = require('../middlewares/rateLimit');
const {
  registerSchema,
  loginSchema,
  setPasswordSchema,
} = require('../validators/auth.validators');

const router = Router();

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/refresh', refresh);
router.post('/logout', logout);

router.get('/me', requireAuth, me);

router.post(
  '/password',
  requireAuth,
  authLimiter,
  validate(setPasswordSchema),
  setPassword
);

router.get('/google', passport.authenticate('google', { session: false }));
router.get(
  '/google/callback',
  passport.authenticate('google', {
    session: false,
    failureRedirect: loginErrorUlr('google'),
  }),
  googleCallback,
  redirectOnError('google')
);

router.get('/microsoft', microsoftStart, redirectOnError('microsoft'));
router.get(
  '/microsoft/callback',
  microsoftCallback,
  redirectOnError('microsoft')
);

module.exports = router;
