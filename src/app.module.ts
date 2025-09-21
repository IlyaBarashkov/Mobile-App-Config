import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MobileConfigModule } from './mobile-config/mobile-config.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from './shared/app.config';
import { LoggerModule } from './shared/logger/logger.module';
import { CacheModule } from '@nestjs/cache-manager';
import KeyvRedis from '@keyv/redis';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get('database.host'),
        port: config.get<number>('database.port'),
        username: config.get('database.user'),
        password: config.get('database.password'),
        database: config.get('database.name'),
        autoLoadEntities: true,
        synchronize: config.get<boolean>('database.sync'),
      }),
    }),
    CacheModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => {
        const redisUrl = `redis://${config.get('redis.host')}:${config.get('redis.port')}`
        return {
          ttl: 60000, // milliseconds
          stores: [
            new KeyvRedis(redisUrl),
          ],
        };
      },
      isGlobal: true,
    }),
    LoggerModule,
    MobileConfigModule,
  ],
})
export class AppModule { }
