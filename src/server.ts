import 'reflect-metadata';
import app from './app';
import { env } from './config/env';
import { AppDataSource } from './config/data-source';

const bootstrap = async (): Promise<void> => {
  try {
    await AppDataSource.initialize();
    console.log('Conexión a base de datos establecida con TypeORM');

    const server = app.listen(env.PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${env.PORT}`);
    });

    process.on('SIGTERM', () => {
      server.close(async () => {
        await AppDataSource.destroy();
        process.exit(0);
      });
    });
  } catch (error) {
    console.error('Error al inicializar la aplicación:', error);
    process.exit(1);
  }
};

bootstrap();
