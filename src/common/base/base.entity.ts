import { Users } from '../../modules/users/domain/users.entity';
import {
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

export abstract class BaseEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @ManyToOne(() => Users, { eager: false, nullable: true })
  @JoinColumn({ name: 'created_by' })
  created_by: Users | null;

  @CreateDateColumn({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @ManyToOne(() => Users, { eager: false, nullable: true })
  @JoinColumn({ name: 'updated_by' })
  updated_by: Users | null;

  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  updated_at: Date | null;

  @ManyToOne(() => Users, { eager: false, nullable: true })
  @JoinColumn({ name: 'deleted_by' })
  deleted_by: Users | null;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deleted_at: Date | null;
}
