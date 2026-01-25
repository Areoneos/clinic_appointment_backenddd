import {
  EventSubscriber,
  EntitySubscriberInterface,
  InsertEvent,
  UpdateEvent,
  RemoveEvent,
} from 'typeorm';
import { Company } from '../../domain/company.entity';

@EventSubscriber()
export class CompanySubscriber implements EntitySubscriberInterface<Company> {
  listenTo() {
    return Company;
  }

  afterInsert(event: InsertEvent<Company>): void {
    console.log(
      `Company created: ${event.entity.company_name} (ID: ${event.entity.id})`,
    );
  }

  afterUpdate(event: UpdateEvent<Company>): void {
    if (event.entity) {
      console.log(
        `Company updated: ${event.entity.company_name} (ID: ${event.entity.id})`,
      );
    }
  }

  beforeRemove(event: RemoveEvent<Company>): void {
    if (!event.entity) return;
    console.log(
      `Company soft deleted: ${event.entity.company_name} (ID: ${event.entity.id})`,
    );
  }
}
