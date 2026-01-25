import {
  Repository,
  FindOptionsWhere,
  FindManyOptions,
  DeepPartial,
  IsNull,
} from 'typeorm';
import { Branch } from '../../domain/branch.entity';
import { Users } from '../../../../modules/users/domain/users.entity';

export abstract class BaseBranchRepository<T extends Branch> {
  constructor(protected readonly repository: Repository<T>) {}

  async findById(id: number): Promise<T | null> {
    return this.repository.findOne({ where: { id } as FindOptionsWhere<T> });
  }

  async findAll(options?: FindManyOptions<T>): Promise<T[]> {
    return this.repository.find({
      ...options,
      where: {
        ...(options?.where || {}),
        deleted_at: IsNull(),
      } as FindOptionsWhere<T>,
    });
  }

  async create(entityData: DeepPartial<T>): Promise<T> {
    const entity = this.repository.create(entityData);
    return await this.repository.save(entity);
  }

  async save(entity: T): Promise<T> {
    return this.repository.save(entity);
  }

  async softDelete(id: number, deleted_by?: Users): Promise<void> {
    const entity = await this.findById(id);
    if (entity) {
      entity.deleted_by = Number(deleted_by?.id) || null;
      await this.repository.save(entity);
      await this.repository.softRemove(entity);
    }
  }

  async restore(id: number): Promise<void> {
    await this.repository.restore({ id } as FindOptionsWhere<T>);
  }

  async find(options?: FindManyOptions<T>): Promise<T[]> {
    return this.repository.find(options);
  }

  async findOne(options: FindManyOptions<T>): Promise<T | null> {
    return this.repository.findOne(options);
  }
}
