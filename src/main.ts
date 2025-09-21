import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { HttpExceptionFilter } from './shared/http-exception.filter';
import { LoggerService } from './shared/logger/logger.service';
import { AppValidationPipe } from './shared/app.validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.useGlobalFilters(new HttpExceptionFilter(new LoggerService()));

  app.useGlobalPipes(new AppValidationPipe());

  await app.listen(configService.get<number>('port', 3000));
}

bootstrap();
