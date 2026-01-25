import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('audit_logs')
export class AuditLog {
  // Auto-increment primary key
  @PrimaryGeneratedColumn('increment')
  id?: number;

  // Name of the entity being logged, e.g., 'Company'
  @Column()
  entity_name!: string;

  // ID of the entity being logged (must match type of entity's PK)
  @Column()
  entity_id!: number;

  // Action performed
  @Column()
  action!: 'INSERT' | 'UPDATE' | 'DELETE';

  // Optional JSON snapshots of entity before/after changes
  @Column({ type: 'json', nullable: true })
  before?: any;

  @Column({ type: 'json', nullable: true })
  after?: any;

  // Optional ID of the user who performed the action
  @Column({ nullable: true })
  user_id?: number;

  // Auto-generated timestamp
  @CreateDateColumn()
  created_at?: Date;
}
