const env = require('./config/env');
const app = require('./app');
const connectDatabase = require('./config/database.js');

async function start() {
  try {
    await connectDatabase();
    console.log('mongo conectado');

    const server = app.listen(env.PORT, () => {
      console.log(`API rodando em http:localhost${env.PORT}`);
    });

    const shutdown = (signal) => {
      console.log(`\n${signal} recebido, encerrando`);
      server.close(() => process.exit(0));
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('falha ao iniciar servidor', err.message);
    process.exit(1);
  }
}

start();
