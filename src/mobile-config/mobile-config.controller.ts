import { Controller, Get, Query, Req } from '@nestjs/common';
import { MobileConfigService } from './mobile-config.service';
import { GetConfigDto } from './dtos/get-config.dto';

@Controller('/config')
export class MobileConfigController {
  constructor(private readonly service: MobileConfigService) { }

  @Get()
  getConfig(@Query() getConfigDto: GetConfigDto): string {
    return this.service.getConfig(getConfigDto);
  }
}
