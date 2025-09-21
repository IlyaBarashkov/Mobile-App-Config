import { numbersToSemVer } from '../helpers/semver-converter.helper';
import { IGetConfig } from '../interfaces/get-config.inteface';
import { IGetResourceInput } from '../interfaces/get-resource.input.inteface';
import {
  IResource,
  IResourceProviderResult,
} from '../interfaces/resource.inteface';

export abstract class ResourceProvider {
  abstract key: string;
  abstract provide(input: IGetConfig): Promise<IResourceProviderResult>;
  protected abstract getResource(input: IGetResourceInput): Promise<any>;

  protected prepareResource(resource: IResource, urls: string[]) {
    const { hash, major, minor, patch } = resource;

    return {
      hash,
      version: numbersToSemVer([major, minor, patch]),
      urls,
    };
  }
}
