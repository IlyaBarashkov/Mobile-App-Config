import { NotFoundException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { AssetEntity } from "../enities/asset.entity";
import { IGetResourceInput } from "../interfaces/get-resource.input.inteface";
import { semVerToNumbers } from "../helpers/semver-converter.helper";
import { IGetConfig } from "../interfaces/get-config.inteface";
import { ResourceProvider } from "./base-resource.provider";
import { LoggerService } from "src/shared/logger/logger.service";

export class AssetProvider extends ResourceProvider {
  constructor(
    @InjectRepository(AssetEntity)
    private assetRepository: Repository<AssetEntity>,
    private configService: ConfigService,
    private loggerService: LoggerService,
  ) {
    super()
  }

  async provide(input: IGetConfig) {
    const { appVersion, platform, assetsVersion } = input;
    const [major, minor, patch] = semVerToNumbers(appVersion);
    const assets = await this.getResource({ platform, major, minor, patch });
    const mappedAssets = this.prepareResources(assets, this.configService.get('urls.assets'), assetsVersion);

    if (mappedAssets.length === 0) {
      throw new NotFoundException(
        `Configuration not found for appVersion ${appVersion} (${platform})`,
      );
    }

    return {
      assets: mappedAssets
    }

  }

  protected async getResource(input: IGetResourceInput) {
    const { major, platform } = input;

    return this.assetRepository
      .createQueryBuilder('assets')
      .select()
      .where('assets.major = :major', { major })
      .andWhere('assets.platform = :platform', { platform })
      .getMany();
  }
}