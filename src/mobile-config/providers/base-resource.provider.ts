import { numbersToSemVer } from "../helpers/semver-converter.helper";
import { IGetConfig } from "../interfaces/get-config.inteface";
import { IGetResourceInput } from '../interfaces/get-resource.input.inteface';

export abstract class ResourceProvider {
  abstract key: string;
  abstract provide(input: IGetConfig)
  protected abstract getResource(input: IGetResourceInput): Promise<any>

  protected prepareResource(resource, urls) {
    const { hash, major, minor, patch } = resource;

    return {
      hash,
      version: numbersToSemVer([major, minor, patch]),
      urls,
    }
  }
}