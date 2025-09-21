import { numbersToSemVer } from "../helpers/semver-converter.helper";
import { IGetConfig } from "../interfaces/get-config.inteface";
import { IGetResourceInput } from "../interfaces/get-resource.input.inteface";

export abstract class ResourceProvider {
  abstract provide(input: IGetConfig)
  protected abstract getResource(input: IGetResourceInput): Promise<any>

  protected prepareResources(resources, urls, version) {
    return resources.reduce((acc, { hash, major, minor, patch }) => {
      const mapped = {
        hash,
        version: numbersToSemVer([major, minor, patch]),
        urls,
      };

      if (!version || version === mapped.version) {
        acc.push(mapped);
      }

      return acc;
    }, []);
  }
}