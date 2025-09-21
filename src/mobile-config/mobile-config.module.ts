import { Module } from '@nestjs/common';
import { MobileConfigController } from './mobile-config.controller';
import { MobileConfigService } from './mobile-config.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssetEntity } from './enities/asset.entity';
import { DefinitionEntity } from './enities/definition.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AssetEntity, DefinitionEntity])],
  controllers: [MobileConfigController],
  providers: [MobileConfigService],
})
export class MobileConfigModule {}
