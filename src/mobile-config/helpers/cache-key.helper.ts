import { PlatformEnum } from '../enums/platform.enum';
import { semVerToNumbers } from './semver-converter.helper';

export function getCacheKey(platform: PlatformEnum, version: string): string {
  const [major, minor] = semVerToNumbers(version);
  return `config:${platform}:${major}:${minor}`;
}

export function getRegistryKey(
  platform: PlatformEnum,
  version: string,
): string {
  const [major] = semVerToNumbers(version);
  return `keys:${platform}:${major}`;
}
