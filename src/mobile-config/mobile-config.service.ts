import { Injectable, OnModuleInit } from '@nestjs/common';
import { IGetConfig, IGetConfigResult } from './interfaces/get-config.inteface';
import { ConfigService } from '@nestjs/config';
import { LoggerService } from 'src/shared/logger/logger.service';
import { ResourceProvider } from './providers/base-resource.provider';
import { ModuleRef } from '@nestjs/core';
import { ResourceProviderKey } from './enums/resource-provider-key.enum';
import { providers } from './providers';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AssetEntity } from './enities/asset.entity';
import { semVerToNumbers } from './helpers/semver-converter.helper';
import { DefinitionEntity } from './enities/definition.entity';
import { ICreateResource } from './interfaces/create-resource.interface';
import { getCacheKey } from './helpers/cache-key.helper';
import { CacheService } from 'src/shared/cache/cache.service';

@Injectable()
export class MobileConfigService implements OnModuleInit {
  private resourceProviders: ResourceProvider[] = [];

  constructor(
    private configService: ConfigService,
    private loggerService: LoggerService,
    private readonly moduleRef: ModuleRef,
    @InjectRepository(AssetEntity)
    private assetRepository: Repository<AssetEntity>,
    @InjectRepository(DefinitionEntity)
    private definitionRepository: Repository<DefinitionEntity>,
    private readonly cache: CacheService,
  ) {}

  onModuleInit() {
    // To add new SemVer dependency or other resource to config next steps are needed:
    //    1. Add new Provider which alings with abstract ResourceProvider to providers directory and providers list
    //    2. Add it's key to providerTokens
    const providerTokens = new Set([
      ResourceProviderKey.ASSET,
      ResourceProviderKey.DEFINITION,
    ]);

    providers.forEach((Provider) => {
      const provider = this.moduleRef.get<ResourceProvider>(Provider, {
        strict: false,
      });

      if (provider && providerTokens.has(provider.key as ResourceProviderKey)) {
        this.resourceProviders.push(provider);
      }
    });
  }

  async getConfig(input: IGetConfig): Promise<IGetConfigResult> {
    const { platform, appVersion } = input;

    const cached = await this.cache.get<IGetConfigResult>(platform, appVersion);

    if (cached) {
      this.loggerService.debug('Returning from cache.', { cached });
      return cached;
    }

    this.loggerService.log('Starting buiding config...', { input });

    const resources = await Promise.all(
      this.resourceProviders.map((provider) => provider.provide(input)),
    );

    this.loggerService.debug('Building config completed', { resources });

    const result = Object.assign(
      {},
      {
        backend_entry_point: {
          jsonrpc_url: this.configService.get<string>('urls.backendEntryPoint'),
        },
      },
      ...resources,
      {
        notifications: {
          jsonrpc_url: this.configService.get<string>('urls.notifications'),
        },
      },
    ) as IGetConfigResult;

    await this.cache.set(platform, appVersion, result);

    return result;
  }

  async addAsset(input: ICreateResource): Promise<void> {
    this.loggerService.log('Starting adding asset...', { input });

    const { version, platform, hash } = input;
    const [major, minor, patch] = semVerToNumbers(version);

    await this.assetRepository.save(
      this.assetRepository.create({
        platform,
        hash,
        major,
        minor,
        patch,
      }),
    );

    const cacheKey = getCacheKey(platform, version);
    this.loggerService.debug('Invalidating cache...', cacheKey);
    await this.cache.invalidateAsset(platform, version);
  }

  async addDefinition(input: ICreateResource): Promise<void> {
    this.loggerService.log('Starting adding definition...', { input });

    const { version, platform, hash } = input;
    const [major, minor, patch] = semVerToNumbers(version);

    await this.definitionRepository.save(
      this.definitionRepository.create({
        platform,
        hash,
        major,
        minor,
        patch,
      }),
    );

    const cacheKey = getCacheKey(platform, version);
    this.loggerService.debug('Invalidating cache...', cacheKey);
    await this.cache.invalidateDefinition(platform, version);
  }
}
