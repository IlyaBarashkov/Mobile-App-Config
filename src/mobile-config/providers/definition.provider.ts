import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { semVerToNumbers } from '../helpers/semver-converter.helper';
import { IGetConfig } from '../interfaces/get-config.inteface';
import { DefinitionEntity } from '../enities/definition.entity';
import { ResourceProvider } from './base-resource.provider';
import { LoggerService } from 'src/shared/logger/logger.service';
import { ResourceProviderKey } from '../enums/resource-provider-key.enum';
import { InjectRepository } from '@nestjs/typeorm';
import { IGetResourceInput } from '../interfaces/get-resource.input.inteface';
import { IResourceProviderResult } from '../interfaces/resource.inteface';

@Injectable()
export class DefinitionProvider extends ResourceProvider {
  key = ResourceProviderKey.DEFINITION;

  constructor(
    @InjectRepository(DefinitionEntity)
    private definitionRepository: Repository<DefinitionEntity>,
    private configService: ConfigService,
    private loggerService: LoggerService,
  ) {
    super();
  }

  async provide(input: IGetConfig): Promise<IResourceProviderResult> {
    const { appVersion, platform, definitionsVersion } = input;
    const [major, minor] = semVerToNumbers(appVersion);
    const filter = {
      platform,
      major,
      minor,
    };

    if (definitionsVersion) {
      const [majorDef, minorDef, patchDef] =
        semVerToNumbers(definitionsVersion);

      if (major !== majorDef && minor !== minorDef) {
        throw new NotFoundException(
          `Configuration not found for appVersion ${appVersion} (${platform})`,
        );
      }

      filter['patch'] = patchDef;
    }

    const definition = await this.getResource(filter);

    if (!definition) {
      throw new NotFoundException(
        `Configuration not found for appVersion ${appVersion} (${platform})`,
      );
    }

    const mappedDefinitions = this.prepareResource(
      definition,
      this.configService.get('urls.definitions') as string[],
    );

    return {
      definitions: mappedDefinitions,
    };
  }

  protected async getResource(
    input: IGetResourceInput,
  ): Promise<DefinitionEntity | null> {
    const { major, minor, patch, platform } = input;

    const query = this.definitionRepository
      .createQueryBuilder('definitions')
      .select()
      .where('definitions.major = :major', { major })
      .andWhere('definitions.minor = :minor', { minor });

    if (patch) {
      query.andWhere('definitions.patch = :patch', { patch });
    }

    query
      .andWhere('definitions.platform = :platform', { platform })
      .orderBy('definitions.patch', 'DESC');

    this.loggerService.debug('[Definition] Raw query', query.getSql());

    return query.getOne();
  }
}
