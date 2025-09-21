import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AssetEntity } from '../enities/asset.entity';
import { semVerToNumbers } from '../helpers/semver-converter.helper';
import { IGetConfig } from '../interfaces/get-config.inteface';
import { ResourceProvider } from './base-resource.provider';
import { LoggerService } from 'src/shared/logger/logger.service';
import { ResourceProviderKey } from '../enums/resource-provider-key.enum';
import { IGetResourceInput } from '../interfaces/get-resource.input.inteface';
import { IResourceProviderResult } from '../interfaces/resource.inteface';

@Injectable()
export class AssetProvider extends ResourceProvider {
  key = ResourceProviderKey.ASSET;

  constructor(
    @InjectRepository(AssetEntity)
    private assetRepository: Repository<AssetEntity>,
    private configService: ConfigService,
    private loggerService: LoggerService,
  ) {
    super();
  }

  async provide(input: IGetConfig): Promise<IResourceProviderResult> {
    const { appVersion, platform, assetsVersion } = input;

    const [major] = semVerToNumbers(appVersion);
    const filter = {
      platform,
      major,
    };

    if (assetsVersion) {
      const [majorAssets, minorAssets, patchAssets] =
        semVerToNumbers(assetsVersion);

      if (major !== majorAssets) {
        throw new NotFoundException(
          `Configuration not found for appVersion ${appVersion} (${platform})`,
        );
      }

      filter['minor'] = minorAssets;
      filter['patch'] = patchAssets;
    }

    const asset = await this.getResource(filter);

    if (!asset) {
      throw new NotFoundException(
        `Configuration not found for appVersion ${appVersion} (${platform})`,
      );
    }

    const mappedAssets = this.prepareResource(
      asset,
      this.configService.get('urls.assets') as string[],
    );

    return {
      assets: mappedAssets,
    };
  }

  protected async getResource(
    input: IGetResourceInput,
  ): Promise<AssetEntity | null> {
    const { major, minor, patch, platform } = input;

    const query = this.assetRepository
      .createQueryBuilder('assets')
      .select()
      .where('assets.major = :major', { major });

    if (minor) {
      query.andWhere('assets.minor = :minor', { minor });
    }

    if (patch) {
      query.andWhere('assets.patch = :patch', { patch });
    }

    query
      .andWhere('assets.platform = :platform', { platform })
      .orderBy('assets.minor', 'DESC')
      .addOrderBy('assets.patch', 'DESC');

    this.loggerService.debug('[Asset] Raw query', query.getSql());

    return query.getOne();
  }
}
