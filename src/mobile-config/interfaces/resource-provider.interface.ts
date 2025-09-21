import { IGetConfig } from "./get-config.inteface";
import { IGetResourceInput } from "./get-resource.input.inteface";

export interface IResourceProvider {
  provide(input: IGetConfig): Promise<any>;
  getResource(input: IGetResourceInput): Promise<any>;
}