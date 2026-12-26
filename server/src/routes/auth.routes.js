const { Router } = require('express');

const {
  register,
  login,
  refresh,
  logout,
  me,
} = require('../controllers/auth.controller');
const validate = require('../middlewares/validate');
const requireAuth = require('../middlewares/requireAuth');
const { authLimiter } = require('../middlewares/rateLimit');
const {
  registerSchema,
  loginSchema,
} = require('../validators/auth.validators');

const router = Router();

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);
router.post('/refresh', refresh);
router.post('/logout', logout);

router.get('/me', requireAuth, me);

module.exports = router;
