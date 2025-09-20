import { Controller, Get } from '@nestjs/common';
import { MobileConfigService } from './mobile-config.service';

@Controller('/config')
export class MobileConfigController {
  constructor(private readonly service: MobileConfigService) {}

  @Get()
  getConfig(): string {
    return this.service.getConfig();
  }
}
