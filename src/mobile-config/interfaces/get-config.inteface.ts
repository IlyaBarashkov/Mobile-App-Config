import { PlatformEnum } from '../enums/platform.enum';
import { IResourceResult } from './resource.inteface';

export interface IGetConfig {
  appVersion: string;
  platform: PlatformEnum;
  assetsVersion?: string;
  definitionsVersion?: string;
}

export interface IJsonRPCService {
  jsonrpc_url: string;
}

export interface IGetConfigResult {
  backend_entry_point: IJsonRPCService;
  notifications: IJsonRPCService;
  assets: IResourceResult;
  definitions: IResourceResult;
}
