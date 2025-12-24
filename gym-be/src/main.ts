import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ExceptionFilter, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS 설정
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });

  // 전역 Validation Pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // TODO: 전역 Exception Filter
  //app.useGlobalFilters(new HttpExcpetion);

  app.setGlobalPrefix('api');

  await app.listen(process.env.PORT ?? 4000);
  console.log(`🚀 Application is running on: ${await app.getUrl()}`);
}
bootstrap();
