import 'reflect-metadata';
import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { AssetEntity } from 'src/mobile-config/enities/asset.entity';
import { DefinitionEntity } from 'src/mobile-config/enities/definition.entity';

dotenv.config();

export const AppDataSource = new DataSource({
    type: 'mysql',
    host: process.env.DATABASE_HOST,
    port: +(process.env.DATABASE_PORT || 3306),
    username: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
    entities: [AssetEntity, DefinitionEntity],
    synchronize: true,
  });