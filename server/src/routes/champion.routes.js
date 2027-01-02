const { Router } = require('express');

const { list } = require('../controllers/champion.controller');
const requireAuth = require('../middlewares/requireAuth');

const router = Router();

router.get('/', requireAuth, list);

module.exports = router;
