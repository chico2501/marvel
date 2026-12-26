const {
  connectDatabase,
  disconnectDatabase,
} = require('../src/config/database');
const User = require('../src/models/User');
const RefreshToken = require('../src/models/RefreshToken');

async function main() {
  await connectDatabase();

  await User.init();
  await RefreshToken.init();

  await RefreshToken.deleteOne({ email: 'teste@marvel.com' });

  const user = await User.create({
    email: ' Teste@Marvel.com',
    name: 'Usuário Teste',
    passwordHash: 'hash-falso-so-para-teste',
  });

  console.log('Salvo (toJSON, sem o hash):', user.toJSON());

  const semHash = await User.findById(user.id);
  console.log('Busca normal, passwordHash =', semHash.passwordHash);

  const comHash = await User.findById(user.id).select('+passwordHash');
  console.log('Com +passwordHash =', comHash.passwordHash);

  await RefreshToken.create({
    userId: user.id,
    tokenHash: `teste-${Date.now()}`,
    expiresAt: new Date(Date.now() + 30 * 1000),
  });
  console.log(
    'Refresh token criado: deve sumir do Compass em cerca de 1 a 2 minutos'
  );

  await disconnectDatabase();
}

main().catch(async (err) => {
  console.error(err);
  await disconnectDatabase();
  process.exit(1);
});
