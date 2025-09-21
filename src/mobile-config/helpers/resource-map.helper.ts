import { numbersToSemVer } from './semver-converter.helper';

export function prepareResources(resources, urls, version) {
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
