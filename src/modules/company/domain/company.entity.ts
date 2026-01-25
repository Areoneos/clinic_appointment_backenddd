import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../../../common/base/base.entity';
import { CommonStatusEnum } from '../../../common/enums/common-status.enum';

@Entity('companies')
export class Company extends BaseEntity {
  @Column({ type: 'varchar', length: 255 })
  company_name: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  short_name: string | null;

  @Column({ type: 'text', nullable: true })
  company_description: string | null;

  @Column({ type: 'varchar', length: 500, nullable: true })
  company_logo: string | null;

  @Column({
    type: 'enum',
    enum: CommonStatusEnum,
    nullable: false,
    default: CommonStatusEnum.ACTIVE,
  })
  status: CommonStatusEnum.ACTIVE | CommonStatusEnum.INACTIVE;
}
