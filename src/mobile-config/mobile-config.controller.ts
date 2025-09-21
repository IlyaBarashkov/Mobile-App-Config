import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { MobileConfigService } from './mobile-config.service';
import { GetConfigDto } from './dtos/get-config.dto';
import { CreateResourceDto } from './dtos/create-resource.dto';

@Controller('/config')
export class MobileConfigController {
  constructor(private readonly service: MobileConfigService) {}

  @Get()
  getConfig(@Query() getConfigDto: GetConfigDto) {
    return this.service.getConfig(getConfigDto);
  }

  @Post('/asset')
  addAsset(@Body() createResourceDto: CreateResourceDto) {
    return this.service.addAsset(createResourceDto);
  }

  @Post('/definition')
  addDefinition(@Body() createResourceDto: CreateResourceDto) {
    return this.service.addDefinition(createResourceDto);
  }
}
