import { Injectable } from '@nestjs/common';
import { IGetConfig } from './interfaces/get-config.inteface';
import { AssetEntity } from './enities/asset.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { DefinitionEntity } from './enities/definition.entity';
import { ConfigService } from '@nestjs/config';
import { LoggerService } from 'src/shared/logger/logger.service';
import * as providers from './providers';
import { ResourceProvider } from './providers/base-resource.provider';

@Injectable()
export class MobileConfigService {
  resourceProvidersMap = new Map()
  private resourceProviders: ResourceProvider[] = []

  constructor(
    @InjectRepository(AssetEntity)
    private assetRepository: Repository<AssetEntity>,
    @InjectRepository(DefinitionEntity)
    private definitionRepository: Repository<DefinitionEntity>,
    private configService: ConfigService,
    private loggerService: LoggerService,
  ) {
    this.resourceProvidersMap.set(providers.AssetProvider.name, this.assetRepository)
    this.resourceProvidersMap.set(providers.DefinitionProvider.name, this.definitionRepository)
  }

  onModuleInit() {
    Object.values(providers).forEach(Provider => {
      if (this.resourceProvidersMap.has(Provider.name)) {
        this.resourceProviders.push(new Provider(this.resourceProvidersMap.get(Provider.name), this.configService, this.loggerService))
      }
    })
  }

  async getConfig(input: IGetConfig) {
    const result = await Promise.all(this.resourceProviders.map(provider => provider.provide(input)));

    return Object.assign({}, ...result, {
      backend_entry_point: {
        jsonrpc_url: this.configService.get('urls.backendEntryPoint'),
      },
      notifications: {
        jsonrpc_url: this.configService.get('urls.notifications'),
      },
    })
  }
}
