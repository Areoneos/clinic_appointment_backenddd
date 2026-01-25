import {
  EventSubscriber,
  EntitySubscriberInterface,
  // InsertEvent,
  // UpdateEvent,
  // RemoveEvent,
} from 'typeorm';
import { Users } from '../../domain/users.entity';

@EventSubscriber()
export class UsersSubscriber implements EntitySubscriberInterface<Users> {
  listenTo() {
    return Users;
  }

  // afterInsert(event: InsertEvent<Users>): void {
  //   console.log(`User created: ${event.entity.email} (ID: ${event.entity.id})`);
  // }

  // afterUpdate(event: UpdateEvent<Users>): void {
  //   if (event.entity) {
  //     console.log(`User updated: ${event.entity.email} (ID: ${event.entity.id})`);
  //   }
  // }

  // beforeRemove(event: RemoveEvent<Users>): void {
  //   console.log(`code here for delete`);
  // }
}
