import {
  EventSubscriber,
  EntitySubscriberInterface,
  InsertEvent,
  UpdateEvent,
  RemoveEvent,
} from 'typeorm';
import { Branch } from '../../domain/branch.entity';

@EventSubscriber()
export class BranchSubscriber implements EntitySubscriberInterface<Branch> {
  listenTo() {
    return Branch;
  }

  afterInsert(event: InsertEvent<Branch>): void {
    console.log(`Branch created: ${event.entity.branch_name} (ID: ${event.entity.id})`);
  }

  afterUpdate(event: UpdateEvent<Branch>): void {
    if (event.entity) {
      console.log(`Branch updated: ${(event.entity as Branch).branch_name} (ID: ${(event.entity as Branch).id})`);
    }
  }

  beforeRemove(event: RemoveEvent<Branch>): void {
    if (event.entity) {
      console.log(`Branch soft deleted: ${event.entity.branch_name} (ID: ${event.entity.id})`);
    }
  }
}
