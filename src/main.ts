import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // tự loại bỏ field không khai báo trong DTO
      forbidNonWhitelisted: true, // trả lỗi nếu có field lạ
      transform: true, // convert body thành class instance DTO
    }),
  );
  await app.listen(process.env.PORT ?? 9000);
}
bootstrap();
