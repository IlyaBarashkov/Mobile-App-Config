import { Injectable, OnModuleInit } from '@nestjs/common';
import { IGetConfig, IGetConfigResult } from './interfaces/get-config.inteface';
import { ConfigService } from '@nestjs/config';
import { LoggerService } from 'src/shared/logger/logger.service';
import { ResourceProvider } from './providers/base-resource.provider';
import { ModuleRef } from '@nestjs/core';
import { ResourceProviderKey } from './enums/resource-provider-key.enum';
import { providers } from './providers';

@Injectable()
export class MobileConfigService implements OnModuleInit {
  private resourceProviders: ResourceProvider[] = [];

  constructor(
    private configService: ConfigService,
    private loggerService: LoggerService,
    private readonly moduleRef: ModuleRef,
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
    this.loggerService.log('Starting buiding config...', { input });

    const result = await Promise.all(
      this.resourceProviders.map((provider) => provider.provide(input)),
    );

    this.loggerService.debug('Building config completed', { result });

    return Object.assign(
      {},
      {
        backend_entry_point: {
          jsonrpc_url: this.configService.get<string>('urls.backendEntryPoint'),
        },
      },
      ...result,
      {
        notifications: {
          jsonrpc_url: this.configService.get<string>('urls.notifications'),
        },
      },
    ) as IGetConfigResult;
  }
}
