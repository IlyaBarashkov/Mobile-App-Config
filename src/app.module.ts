import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MobileConfigModule } from './mobile-config/mobile-config.module';
import * as dotenv from 'dotenv';

dotenv.config();

@Module({
    imports: [
      TypeOrmModule.forRoot({
        type: 'mysql',
        host: process.env.DATABASE_HOST,
        port: +(process.env.DATABASE_PORT || 3306),
        username: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        database: process.env.DATABASE_NAME,
        synchronize: true,
      }),
      MobileConfigModule,
    ],
  })
  export class AppModule {}
