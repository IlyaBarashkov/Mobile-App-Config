export interface IResource {
  hash: string;
  major: number;
  minor: number;
  patch: number;
}

export interface IResourceResult {
  hash: string;
  version: string;
  urls: string[];
}

export interface IResourceProviderResult {
  [resource: string]: IResourceResult;
}
