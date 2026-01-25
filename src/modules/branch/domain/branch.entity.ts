import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../../common/base/base.entity';
import { Company } from '../../company/domain/company.entity';
import { CommonStatusEnum } from '../../../common/enums/common-status.enum';

@Entity('branches')
export class Branch extends BaseEntity {
  @Column({ type: 'int' })
  company_id: number;

  @Column({ type: 'varchar', length: 50 })
  branch_code: string;

  @Column({ type: 'varchar', length: 255 })
  branch_name: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  muni_city: string | null;

  @Column({ type: 'varchar', length: 100, nullable: true })
  province: string | null;

  @Column({ type: 'varchar', length: 10, nullable: true })
  zipcode: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  email_add: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  telephone: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  cellphone: string | null;

  @Column({ type: 'date', nullable: true })
  date_establishment: Date | null;

  @Column({ type: 'boolean', default: false })
  is_main: boolean;

  @Column({
    type: 'enum',
    enum: CommonStatusEnum,
    nullable: false,
    default: CommonStatusEnum.ACTIVE,
  })
  status: CommonStatusEnum;

  @ManyToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;
}
