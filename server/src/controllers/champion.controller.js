const Champion = require('../models/Champion');

const LIST_FIELDS = '-_id riotId name title tags loadingUrl';

async function list(req, res) {
  const champions = await Champion.find()
    .select(LIST_FIELDS)
    .sort({ name: 1 })
    .collation({ locale: 'pt' })
    .lean();

  return res.status(200).json({ champions });
}

module.exports = { list };
