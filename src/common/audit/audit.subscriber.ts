import {
  EventSubscriber,
  EntitySubscriberInterface,
  InsertEvent,
  UpdateEvent,
  RemoveEvent,
} from 'typeorm';
import { BaseEntity } from '../base/base.entity';
import { AuditLog } from './audit-log.entity';

@EventSubscriber()
export class AuditSubscriber implements EntitySubscriberInterface<BaseEntity> {
  private skipEntities = ['AuditLog']; // 👈 entities not to audit

  async afterInsert(event: InsertEvent<BaseEntity>) {
    if (!event.entity) return;
    if (this.skipEntities.includes(event.metadata.name)) return; // skip AuditLog itself

    const auditRepo = event.manager.getRepository(AuditLog);
    const auditLog = auditRepo.create({
      entity_name: event.metadata.name,
      entity_id: event.entity.id,
      action: 'INSERT',
      after: event.entity,
      user_id: event.entity?.created_by ?? undefined,
    });
    await auditRepo.save(auditLog);
  }

  async afterUpdate(event: UpdateEvent<BaseEntity>) {
    if (!event.entity) return;
    if (this.skipEntities.includes(event.metadata.name)) return; // skip AuditLog

    const auditRepo = event.manager.getRepository(AuditLog);
    const auditLog = auditRepo.create({
      entity_name: event.metadata.name,
      entity_id: Number(event.entity?.id),
      action: 'UPDATE',
      before: event.databaseEntity,
      after: event.entity,
      user_id:
        event.entity?.updated_by !== undefined
          ? Number(event.entity.updated_by)
          : undefined,
    });
    await auditRepo.save(auditLog);
  }

  async afterRemove(event: RemoveEvent<BaseEntity>) {
    if (!event.entity) return;
    if (this.skipEntities.includes(event.metadata.name)) return; // skip AuditLog

    const auditRepo = event.manager.getRepository(AuditLog);
    const auditLog = auditRepo.create({
      entity_name: event.metadata.name,
      entity_id: event.entity.id,
      action: 'DELETE',
      before: event.entity,
      after: null,
      user_id: event.entity?.deleted_by ?? undefined,
    });
    await auditRepo.save(auditLog);
  }
}
