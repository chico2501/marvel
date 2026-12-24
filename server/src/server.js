const env = require('./config/env');
const app = require('./app');
const { connectDatabase, disconnectDatabase } = require('./config/database');

async function start() {
  try {
    await connectDatabase();
    console.log('MongoDb conectado com sucesso');

    const server = app.listen(env.PORT, (error) => {
      if (error) {
        console.error(
          `Não foi possível usar a porta: ${env.PORT}`,
          error.message
        );
        process.exit(1);
      }
      console.log(`Servidor rodando em http://localhost:${env.PORT}`);
    });

    const shutdown = (signal) => {
      console.log(`Recebido sinal ${signal}. Encerrando o servidor...`);
      server.close(async () => {
        console.log('Servidor encerrado.');
        await disconnectDatabase();
        process.exit(0);
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('Erro ao iniciar o servidor:', err.message);
    process.exit(1);
  }
}

start();
