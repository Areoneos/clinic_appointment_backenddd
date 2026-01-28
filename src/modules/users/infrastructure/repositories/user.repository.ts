import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Users } from '../../domain/users.entity';
import { BaseRepository } from 'src/common/base/base.repository';

@Injectable()
export class UserRepository extends BaseRepository<Users> {
  constructor(
    @InjectRepository(Users)
    private readonly userRepository: Repository<Users>,
  ) {
    super(userRepository);
  }

  async findByEmail(email: string): Promise<Users | null> {
    return this.findOne({
      where: { email, deleted_at: IsNull() },
    });
  }

  async findByUserId(userId: string): Promise<Users | null> {
    return this.findOne({
      where: { user_id: userId, deleted_at: IsNull() },
    });
  }

  async findByBranch(branchId: number): Promise<Users[]> {
    return this.find({
      where: { branch_id: branchId, deleted_at: IsNull() },
    });
  }

  async findWithBranch(id: number): Promise<Users | null> {
    return this.repository.findOne({
      where: { id, deleted_at: IsNull() },
      relations: ['branch'],
    });
  }

  async findAllWithRelations(): Promise<Users[]> {
    return this.repository.find({
      where: { deleted_at: IsNull() },
      relations: ['branch'],
      order: { created_at: 'DESC' },
    });
  }

  async findWithFilters(
    skip: number,
    take: number,
    sortBy: string = 'created_at',
    sortOrder: 'ASC' | 'DESC' = 'DESC',
  ): Promise<{ data: Users[]; total: number }> { 
    const [data, total] = await this.repository.findAndCount({
      skip,
      take,
      order: { [sortBy]: sortOrder } as any,
    });
    return { data, total };
  }
}
