import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';
import { filterLogLevels } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
    logger: filterLogLevels(process.env.LOG_LEVEL ?? '>=warn'),
  });

  app.enableCors({ origin: ['http://localhost:3001'], credentials: true });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.enableShutdownHooks();
  const swaggerConfig = new DocumentBuilder()
    .setTitle('PetPlatform API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);
  const configService = app.get(ConfigService);

  const port = configService.get<number>('PORT') ?? 3001;

  await app.listen(port);
}
await bootstrap();
