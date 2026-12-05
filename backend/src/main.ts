import { NestFactory, Reflector } from '@nestjs/core';
import {
  SwaggerModule,
  DocumentBuilder,
  SwaggerCustomOptions
} from '@nestjs/swagger';
import { config as envVarExtraction } from 'dotenv';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import packageJson from '../package.json';
import { json } from 'express';
import cookieParser from 'cookie-parser';

async function bootstrap(): Promise<void> {
  envVarExtraction();

  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true, }));
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  const limit = '50mb';
  app.use(json({ limit, }));
  app.enableCors();
  app.use(cookieParser());

  const swaggerOptions = new DocumentBuilder()
    .addBearerAuth()
    .setTitle(packageJson.name)
    .setDescription(packageJson.description)
    .setVersion(packageJson.version)
    .build();

  const document = SwaggerModule.createDocument(app, swaggerOptions);
  const customOptions: SwaggerCustomOptions = {
    swaggerOptions: {
      persistAuthorization: true,
    },
  };

  SwaggerModule.setup('api/swagger', app, document, customOptions);
  const { APP_PORT, } = process.env;
  await app.listen(APP_PORT ?? 8080);
}
bootstrap();
