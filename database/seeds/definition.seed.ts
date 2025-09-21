import { DataSource } from 'typeorm';
import { readFile } from 'fs/promises';
import * as path from 'path';
import { PlatformEnum } from 'src/mobile-config/enums/platform.enum';
import { DefinitionEntity } from 'src/mobile-config/enities/definition.entity';

interface Definition {
    version: string;
    hash: string;
}

export async function seedDefinition(dataSource: DataSource) {
  const repo = dataSource.getRepository(DefinitionEntity);

  const raw = await readFile(path.join(__dirname, '..', '..', 'test/fixtures/definitions-fixtures.json'), 'utf-8');
  const seedData = JSON.parse(raw.toString());

  const entries: Partial<DefinitionEntity>[] = [];

  for (const [platform, data] of Object.entries(seedData)) {
    for (const { version, hash } of data as Definition[]) {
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