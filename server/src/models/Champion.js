const { Schema, model } = require('mongoose');

const abilitySchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    imageUrl: { type: String, required: true },
  },
  { _id: false }
);

const spellSchema = new Schema(
  {
    key: { type: String, enum: ['Q', 'W', 'E', 'R'], required: true },
    name: { type: String, required: true },
    description: { type: String },
    cooldown: { type: [Number], default: [] },
    cost: { type: [Number], default: [] },
    range: { type: [Number], default: [] },
    imageUrl: { type: String, required: true },
  },
  { _id: false }
);

const skinSchema = new Schema(
  {
    num: { type: Number, required: true },
    name: { type: String, required: true },
    splashUrl: { type: String, required: true },
  },
  { _id: false }
);

const championSchema = new Schema(
  {
    // Identificador usado pela Riot (ex.: "MonkeyKing" para o Wukong).
    riotId: { type: String, required: true, unique: true },
    key: { type: Number, required: true, unique: true },
    name: { type: String, required: true, index: true },
    title: { type: String, required: true },
    blurb: { type: String },
    lore: { type: String },
    tags: { type: [String], default: [], index: true },
    resource: { type: String },
    info: {
      attack: Number,
      defense: Number,
      magic: Number,
      difficulty: Number,
    },
    stats: { type: Map, of: Number },
    passive: { type: abilitySchema, required: true },
    spells: { type: [spellSchema], default: [] },
    skins: { type: [skinSchema], default: [] },
    allyTips: { type: [String], default: [] },
    enemyTips: { type: [String], default: [] },
    iconUrl: { type: String, required: true },
    splashUrl: { type: String, required: true },
    loadingUrl: { type: String, required: true },
    // Versão do jogo de onde os dados foram importados.
    patch: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);

module.exports = model('Champion', championSchema);
