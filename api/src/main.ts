import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  
  app.useGlobalPipes( new ValidationPipe({
    transform: true,
    transformOptions:{
      enableImplicitConversion: true
    },
    whitelist: true,
    forbidNonWhitelisted: true
  }))

  const config = app.get(ConfigService)
  const port = config.getOrThrow<number>('PORT', 3000)
  await app.listen(port);
}
void bootstrap();
