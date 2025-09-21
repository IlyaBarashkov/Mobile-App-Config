import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  Unique,
} from 'typeorm';
import { PlatformEnum } from '../enums/platform.enum';
import { MobileConfigEntitiesEnum } from '../enums/mobile-config.enities.enum';
import { IndexTypeEnum } from '../enums/index-type.enum';

@Entity({ name: MobileConfigEntitiesEnum.ASSET })
@Unique(
  `${IndexTypeEnum.UC}_${MobileConfigEntitiesEnum.ASSET}_major_minor_patch`,
  ['major', 'minor', 'patch'],
)
@Index(
  `${IndexTypeEnum.IDX}_${MobileConfigEntitiesEnum.ASSET}_major_platform`,
  ['major', 'platform'],
)
export class AssetEntity {
  @PrimaryGeneratedColumn({ unsigned: true })
  id: number;

  @Column({ unsigned: true })
  major: number;

  @Column({ unsigned: true })
  minor: number;

  @Column({ unsigned: true })
  patch: number;

  @Column({ type: 'varchar', length: 64 })
  hash: string;

  @Column({ type: 'varchar' })
  platform: PlatformEnum;

  @CreateDateColumn({ precision: 0, default: () => 'CURRENT_TIMESTAMP(0)' })
  created: Date;

  @UpdateDateColumn({
    precision: 0,
    default: () => 'CURRENT_TIMESTAMP(0)',
    onUpdate: 'CURRENT_TIMESTAMP(0)',
  })
  updated: Date;
}
