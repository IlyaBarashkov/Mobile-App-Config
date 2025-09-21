import { PlatformEnum } from '../enums/platform.enum';

export interface ICreateResource {
  version: string;
  platform: PlatformEnum;
  hash: string;
}
