import { Controller, Get, Query, UseInterceptors } from '@nestjs/common';
import { MobileConfigService } from './mobile-config.service';
import { GetConfigDto } from './dtos/get-config.dto';
import { CacheInterceptor } from '@nestjs/cache-manager';

@Controller('/config')
@UseInterceptors(CacheInterceptor)
export class MobileConfigController {
  constructor(private readonly service: MobileConfigService) { }

  @Get()
  getConfig(@Query() getConfigDto: GetConfigDto) {
    return this.service.getConfig(getConfigDto);
  }
}
