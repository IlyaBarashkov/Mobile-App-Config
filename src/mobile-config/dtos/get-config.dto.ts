import { IsEnum, IsNotEmpty, IsOptional, IsSemVer } from 'class-validator';
import { PlatformEnum } from '../enums/platform.enum';
import { IGetConfig } from '../interfaces/get-config.inteface';

export class GetConfigDto implements IGetConfig {
  @IsSemVer({
    message: 'Invalid format (appVersion): should be SemVer (ex: 0.1.2)',
  })
  @IsNotEmpty({ message: 'Required parameter: appVersion' })
  appVersion: string;

  @IsEnum(PlatformEnum, {
    message: (args) => `Invalid platform: ${args.value}`,
  })
  @IsNotEmpty({ message: 'Required parameter: platform' })
  platform: PlatformEnum;

  @IsSemVer({
    message: 'Invalid format (assetsVersion): should be SemVer (ex: 0.1.2)',
  })
  @IsOptional()
  assetsVersion?: string;

  @IsSemVer({
    message:
      'Invalid format (definitionsVersion): should be SemVer (ex: 0.1.2)',
  })
  @IsOptional()
  definitionsVersion?: string;
}
