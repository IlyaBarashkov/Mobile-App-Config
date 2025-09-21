import { Injectable, NotFoundException } from '@nestjs/common';
import { IGetConfig } from './interfaces/get-config.inteface';
import { AssetEntity } from './enities/asset.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { DefinitionEntity } from './enities/definition.entity';
import { IGetResourceInput } from './interfaces/get-resource.input.inteface';
import { semVerToNumbers } from './helpers/semver-converter.helper';
import { prepareResources } from './helpers/resource-map.helper';
import { ConfigService } from '@nestjs/config';
import { LoggerService } from 'src/shared/logger/logger.service';

@Injectable()
export class MobileConfigService {
  constructor(
    @InjectRepository(AssetEntity)
    private assetRepository: Repository<AssetEntity>,
    @InjectRepository(DefinitionEntity)
    private definitionRepository: Repository<DefinitionEntity>,
    private configService: ConfigService,
    private loggerService: LoggerService,
  ) { }
  async getConfig(input: IGetConfig) {
    const { appVersion, platform, assetsVersion, definitionsVersion } = input;
    const [major, minor, patch] = semVerToNumbers(appVersion);

    this.loggerService.log('Quering resources', { input: { appVersion, platform, assetsVersion, definitionsVersion } })

    const [assets, definitions] = await Promise.all([
      this.getAssets({ platform, major, minor, patch }),
      this.getDefinitions({ platform, major, minor, patch }),
    ]);

    const mappedAssets = prepareResources(assets, this.configService.get('urls.assets'), assetsVersion,);
    const mappedDefinitions = prepareResources(definitions, this.configService.get('urls.definitions'), definitionsVersion);

    if (mappedAssets.length === 0 || mappedDefinitions.length === 0) {
      throw new NotFoundException(
        `Configuration not found for appVersion ${appVersion} (${platform})`,
      );
    }

    return {
      backend_entry_point: {
        jsonrpc_url: this.configService.get('urls.backendEntryPoint'),
      },
      assets: mappedAssets,
      definitions: mappedDefinitions,
      notifications: {
        jsonrpc_url: this.configService.get('urls.notifications'),
      },
    };
  }

  private async getAssets(input: IGetResourceInput) {
    const { major, platform } = input;

    return this.assetRepository
      .createQueryBuilder('assets')
      .select()
      .where('assets.major = :major', { major })
      .andWhere('assets.platform = :platform', { platform })
      .getMany();
  }

  private async getDefinitions(input: IGetResourceInput) {
    const { major, minor, platform } = input;

    return this.definitionRepository
      .createQueryBuilder('definitions')
      .select()
      .where('definitions.major = :major', { major })
      .andWhere('definitions.minor = :minor', { minor })
      .andWhere('definitions.platform = :platform', { platform })
      .getMany();
  }
}
