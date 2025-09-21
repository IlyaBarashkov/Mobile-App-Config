import { PlatformEnum } from '../enums/platform.enum';

export interface IGetResourceInput {
  platform: PlatformEnum;
  major: number;
  minor?: number;
  patch?: number;
}
