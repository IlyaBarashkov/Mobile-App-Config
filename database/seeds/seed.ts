import { DataSource } from 'typeorm';
import { AppDataSource } from '../data-source';
import { seedAssets } from './asset.seed';
import { seedDefinition } from './definition.seed';

async function run() {
  const dataSource: DataSource = await AppDataSource.initialize();

  await seedAssets(dataSource);
  await seedDefinition(dataSource);

  await dataSource.destroy();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});