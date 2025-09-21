import { IsEnum, IsHash, IsNotEmpty, IsSemVer } from 'class-validator';
import { PlatformEnum } from '../enums/platform.enum';
import { ICreateResource } from '../interfaces/create-resource.interface';

export class CreateResourceDto implements ICreateResource {
  @IsSemVer({
    message: 'Invalid format (version): should be SemVer (ex: 0.1.2)',
  })
  @IsNotEmpty({ message: 'Required field: version' })
  version: string;

  @IsEnum(PlatformEnum, {
    message: (args) => `Invalid platform: ${args.value}`,
  })
  @IsNotEmpty({ message: 'Required field: platform' })
  platform: PlatformEnum;

  @IsHash('sha256', {
    message: 'Invalid format (hash): should be hash',
  })
  @IsNotEmpty({ message: 'Required field: hash' })
  hash: string;
}
