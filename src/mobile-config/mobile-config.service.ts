import { Injectable } from '@nestjs/common';

@Injectable()
export class MobileConfigService {
  getConfig(): string {
    return 'Here is your config, sir!';
  }
}
