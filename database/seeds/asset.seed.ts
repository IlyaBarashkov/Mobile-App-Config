import { AssetEntity } from 'src/mobile-config/enities/asset.entity';
import { DataSource } from 'typeorm';
import { readFile } from 'fs/promises';
import * as path from 'path';
import { PlatformEnum } from 'src/mobile-config/enums/platform.enum';

interface Asset {
    version: string;
    hash: string;
}

export async function seedAssets(dataSource: DataSource) {
  const repo = dataSource.getRepository(AssetEntity);

  const raw = await readFile(path.join(__dirname, '..', '..', 'test/fixtures/assets-fixtures.json'), 'utf-8');
  const seedData = JSON.parse(raw.toString());

  const entries: Partial<AssetEntity>[] = [];

  for (const [platform, data] of Object.entries(seedData)) {
    for (const { version, hash } of data as Asset[]) {
        const [ major, minor, patch ] = version.split('.');

        entries.push({ 
            hash,
            major: +major,
            minor: +minor,
            patch: +patch,
            platform: platform as PlatformEnum });

    }
  }

  await repo.save(repo.create(entries))
}