const { Router } = require('express');

const { register, login } = require('../controllers/auth.controller');
const validate = require('../middlewares/validate');
const { authLimiter } = require('../middlewares/rateLimit');
const {
  registerSchema,
  loginSchema,
} = require('../validators/auth.validators');

const router = Router();

router.post('/register', authLimiter, validate(registerSchema), register);
router.post('/login', authLimiter, validate(loginSchema), login);

module.exports = router;
