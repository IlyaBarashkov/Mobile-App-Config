import { Global, Module } from '@nestjs/common';
import { CacheService } from './cache.service';
import { ConfigModule } from '@nestjs/config';
import { CacheProvider } from './cache.provider';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [CacheProvider, CacheService],
  exports: [CacheProvider, CacheService],
})
export class CacheModule {}
