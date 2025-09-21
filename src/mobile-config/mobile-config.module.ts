import { Module } from '@nestjs/common';
import { MobileConfigController } from './mobile-config.controller';
import { MobileConfigService } from './mobile-config.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssetEntity } from './enities/asset.entity';
import { DefinitionEntity } from './enities/definition.entity';
import { LoggerModule } from 'src/shared/logger/logger.module';
import { providers } from './providers';

@Module({
  imports: [TypeOrmModule.forFeature([AssetEntity, DefinitionEntity]), LoggerModule],
  controllers: [MobileConfigController],
  providers: [
    ...providers,
    MobileConfigService,
  ],
})
export class MobileConfigModule { }
