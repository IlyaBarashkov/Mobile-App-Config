import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from 'ioredis';
import { PlatformEnum } from 'src/mobile-config/enums/platform.enum';
import {
  getCacheKey,
  getRegistryKey,
} from 'src/mobile-config/helpers/cache-key.helper';

@Injectable()
export class CacheService {
  ttl: number;

  constructor(
    @Inject('REDIS_CLIENT') private readonly redis: Redis,
    private configService: ConfigService,
  ) {
    this.ttl = this.configService.get<number>('redis.ttl', 120);
  }

  async set(
    platform: PlatformEnum,
    version: string,
    value: any,
    ttlSeconds = this.ttl,
  ) {
    const cacheKey = getCacheKey(platform, version);
    const registryKey = getRegistryKey(platform, version);

    await this.redis.set(cacheKey, JSON.stringify(value), 'EX', ttlSeconds);
    await this.redis.sadd(registryKey, cacheKey);
  }

  async get<T>(platform: PlatformEnum, version: string): Promise<T | null> {
    const cacheKey = getCacheKey(platform, version);
    const raw = await this.redis.get(cacheKey);
    return raw ? (JSON.parse(raw) as T) : null;
  }

  async invalidateAsset(platform: PlatformEnum, version: string) {
    const registryKey = getRegistryKey(platform, version);
    const keys = await this.redis.smembers(registryKey);

    if (keys.length) {
      await this.redis.del(...keys);
      await this.redis.del(registryKey);
    }
  }

  async invalidateDefinition(platform: PlatformEnum, version: string) {
    const cacheKey = getCacheKey(platform, version);
    const registryKey = getRegistryKey(platform, version);

    await this.redis.del(cacheKey);
    await this.redis.srem(registryKey, cacheKey);
  }
}
