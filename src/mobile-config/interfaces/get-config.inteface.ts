import { PlatformEnum } from "../enums/platform.enum";

export interface IGetConfig {
    appVersion: string;
    platform: PlatformEnum;
    assetsVersion?: string;
    definitionsVersion?: string;
}