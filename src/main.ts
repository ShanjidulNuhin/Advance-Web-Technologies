import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import cookieParser from 'cookie-parser'; // Import this

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ENABLE THIS LINE:
  app.use(cookieParser());

  await app.listen(3000);
}
bootstrap();