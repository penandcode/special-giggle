import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { envConfig } from './config/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin(origin, callback) {
      if (!origin || envConfig.allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    }
  });

  await app.listen(process.env.PORT ?? 3000);
  console.log(`Server is up! [Env: ${envConfig.env}] [Port: ${envConfig.port}]`);
}
bootstrap();
