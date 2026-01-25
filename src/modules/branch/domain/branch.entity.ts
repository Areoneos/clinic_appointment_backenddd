import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Company } from '../../company/domain/company.entity';
import { CommonStatusEnum } from '../../../common/enums/common-status.enum';

@Entity('branches')
export class Branch {
  @PrimaryGeneratedColumn('increment')
  id: number;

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

  // Audit fields
  @Column({ type: 'int', nullable: true })
  created_by: number | null;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column({ type: 'int', nullable: true })
  updated_by: number | null;

  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  updated_at: Date | null;

  @Column({ type: 'int', nullable: true })
  deleted_by: number | null;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deleted_at: Date | null;

  //relation area

  @ManyToOne(() => Company, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'company_id' })
  company: Company;
}
