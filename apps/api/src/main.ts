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

  app.enableCors({
    origin: [
      process.env.APP_URL?.replace(/\/+$/, ''),
      'http://localhost:3000',
    ].filter((o): o is string => Boolean(o)),
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.enableShutdownHooks();

  if (
    process.env.NODE_ENV !== 'production' ||
    process.env.ENABLE_DOCS === 'true'
  ) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle('PetPlatform API')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('docs', app, document);
  }

  await app.listen(process.env.PORT ?? 3001);
}
bootstrap().catch((error) => {
  console.error('Application failed to start', error);
  process.exit(1);
});
