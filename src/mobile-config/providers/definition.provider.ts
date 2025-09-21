import { NotFoundException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { Repository } from "typeorm";
import { IGetResourceInput } from "../interfaces/get-resource.input.inteface";
import { semVerToNumbers } from "../helpers/semver-converter.helper";
import { IGetConfig } from "../interfaces/get-config.inteface";
import { DefinitionEntity } from "../enities/definition.entity";
import { ResourceProvider } from "./base-resource.provider";
import { LoggerService } from "src/shared/logger/logger.service";

export class DefinitionProvider extends ResourceProvider {
  constructor(
    private definitionRepository: Repository<DefinitionEntity>,
    private configService: ConfigService,
    private loggerService: LoggerService,
  ) {
    super()
  }

  async provide(input: IGetConfig) {
    const { appVersion, platform, definitionsVersion } = input;
    const [major, minor, patch] = semVerToNumbers(appVersion);
    const definitions = await this.getResource({ platform, major, minor, patch });
    const mappedDefinitions = this.prepareResources(definitions, this.configService.get('urls.definitions'), definitionsVersion);

    if (mappedDefinitions.length === 0) {
      throw new NotFoundException(
        `Configuration not found for appVersion ${appVersion} (${platform})`,
      );
    }

    return {
      definitions: mappedDefinitions
    }

  }

  protected async getResource(input: IGetResourceInput) {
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