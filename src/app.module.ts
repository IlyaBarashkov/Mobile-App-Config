import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MobileConfigModule } from './mobile-config/mobile-config.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RedisModule } from '@nestjs-modules/ioredis';
import configuration from './shared/app.config';
import { LoggerModule } from './shared/logger/logger.module';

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
        RedisModule.forRootAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                type: 'single',
                options: {
                    host: config.get('redis.host'),
                    port: config.get<number>('redis.port'),
                },
            }),
        }),
        LoggerModule,
        MobileConfigModule,
    ],
})
export class AppModule { }
