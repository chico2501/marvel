const { Router } = require('express');

const authRoutes = require('./auth.routes');

const router = Router();

router.get('/health', (req, res) => {
  res.json({ ok: true });
});

router.use('/auth', authRoutes);

module.exports = router;
