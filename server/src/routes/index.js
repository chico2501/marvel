const { Router } = require('express');

const authRoutes = require('./auth.routes');
const championRoutes = require('./champion.routes');

const router = Router();

router.get('/health', (req, res) => {
  res.json({ ok: true });
});

router.use('/auth', authRoutes);
router.use('/champions', championRoutes);

module.exports = router;
