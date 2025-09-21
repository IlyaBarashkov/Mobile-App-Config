import { Injectable } from '@nestjs/common';
import { IGetConfig } from './interfaces/get-config.inteface';

@Injectable()
export class MobileConfigService {
  getConfig(input: IGetConfig): string {
    return 'Here is your config, sir!';
  }
}
