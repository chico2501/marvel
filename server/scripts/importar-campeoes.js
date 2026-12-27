// Importa os campeões do Data Dragon (Riot) para a collection "champions".
// Pode ser executado de novo a cada atualização do jogo: atualiza os campeões
// existentes e cria os novos, sem duplicar.
const {
  connectDatabase,
  disconnectDatabase,
} = require('../src/config/database');
const Champion = require('../src/models/Champion');

const BASE_URL = 'https://ddragon.leagueoflegends.com';
const LANGUAGE = 'pt_BR';
const SPELL_KEYS = ['Q', 'W', 'E', 'R'];
// Nas artes (splash/loading), a Riot usa outra grafia para este campeão.
const ART_IDS = { Fiddlesticks: 'FiddleSticks' };

async function fetchJson(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) {
    throw new Error(`Falha ao buscar ${url}: HTTP ${response.status}`);
  }
  return response.json();
}

// Os textos da Riot trazem tags HTML (<br>, <font>...).
function cleanText(text = '') {
  return text
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .trim();
}

function toChampion(raw, patch) {
  const images = `${BASE_URL}/cdn/${patch}/img`;
  const art = `${BASE_URL}/cdn/img/champion`;
  const artId = ART_IDS[raw.id] || raw.id;

  return {
    riotId: raw.id,
    key: Number(raw.key),
    name: raw.name,
    title: raw.title,
    blurb: cleanText(raw.blurb),
    lore: cleanText(raw.lore),
    tags: raw.tags,
    resource: raw.partype,
    info: raw.info,
    stats: raw.stats,
    passive: {
      name: raw.passive.name,
      description: cleanText(raw.passive.description),
      imageUrl: `${images}/passive/${raw.passive.image.full}`,
    },
    spells: raw.spells.map((spell, index) => ({
      key: SPELL_KEYS[index],
      name: spell.name,
      description: cleanText(spell.description),
      cooldown: spell.cooldown,
      cost: spell.cost,
      range: spell.range,
      imageUrl: `${images}/spell/${spell.image.full}`,
    })),
    skins: raw.skins
      // Variações de uma skin (parentSkin) não têm splash própria.
      .filter((skin) => skin.parentSkin === undefined)
      .map((skin) => ({
        num: skin.num,
        name: skin.name === 'default' ? raw.name : skin.name,
        splashUrl: `${art}/splash/${artId}_${skin.num}.jpg`,
      })),
    allyTips: raw.allytips.map(cleanText),
    enemyTips: raw.enemytips.map(cleanText),
    iconUrl: `${images}/champion/${raw.image.full}`,
    splashUrl: `${art}/splash/${artId}_0.jpg`,
    loadingUrl: `${art}/loading/${artId}_0.jpg`,
    patch,
  };
}

async function main() {
  const [patch] = await fetchJson(`${BASE_URL}/api/versions.json`);
  console.log(`Baixando campeões do patch ${patch}...`);

  const { data } = await fetchJson(
    `${BASE_URL}/cdn/${patch}/data/${LANGUAGE}/championFull.json`
  );
  const champions = Object.values(data).map((raw) => toChampion(raw, patch));

  // Valida tudo antes de gravar: o bulkWrite não roda os validators do schema.
  await Promise.all(champions.map((item) => new Champion(item).validate()));

  await connectDatabase();
  await Champion.init();

  const result = await Champion.bulkWrite(
    champions.map((champion) => ({
      updateOne: {
        filter: { riotId: champion.riotId },
        update: { $set: champion },
        upsert: true,
      },
    }))
  );

  console.log(
    `Criados: ${result.upsertedCount} | Atualizados: ${result.modifiedCount}`
  );
  console.log(`Total na collection: ${await Champion.countDocuments()}`);
}

main()
  .catch((err) => {
    console.error('Erro ao importar campeões:', err.message);
    process.exitCode = 1;
  })
  .finally(disconnectDatabase);
