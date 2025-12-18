import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { logger } from './logger';
import { config } from './config/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule, { logger: false });

    app.useLogger({
      log(message) {
        logger.info(message);
      },
      error(message, trace) {
        logger.error({ trace }, message);
      },
      warn(message) {
        logger.warn(message);
      },
      debug(message) {
        logger.debug(message);
      },
      verbose(message) {
        logger.trace?.(message);
      }
    });

    app.enableCors();

    // Swagger / OpenAPI config
    const configSwagger = new DocumentBuilder()
      .setTitle('NHTSA Vehicles Service')
      .setDescription('REST API for NHTSA vehicles data (backed by ingestion + PostgreSQL)')
      .setVersion('1.0.0')
      .addTag('vehicles')
      .build();

    const document = SwaggerModule.createDocument(app, configSwagger);
    SwaggerModule.setup('api-docs', app, document); 

    await app.listen(config.port);
    logger.info({ port: config.port }, 'NestJS GraphQL server started');
  } catch (err: any) {
    logger.fatal({ err: err?.message }, 'Fatal error during NestJS bootstrap');
    process.exit(1);
  }
}

bootstrap();
