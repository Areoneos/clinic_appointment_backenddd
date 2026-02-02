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
  sort?: string,
  search?: string,
  status?: string,
) {
  const queryBuilder = this.repository.createQueryBuilder('user')
    .where('user.deleted_at IS NULL') 
    .skip(skip)
    .take(take);

  // 1. Safe Dynamic Sorting Logic
  if (sort) {
    try {
      const sortOptions = JSON.parse(sort);
      
      // Define columns that actually exist in your Users entity
      const validColumns = ['id', 'first_name', 'last_name', 'email', 'status', 'created_at'];

      sortOptions.forEach((s: { selector: string; desc: boolean }) => {
        const direction = s.desc ? 'DESC' : 'ASC';
        
        // ONLY add order if the selector is valid for the User entity
        if (validColumns.includes(s.selector)) {
          queryBuilder.addOrderBy(`user.${s.selector}`, direction);
        } else {
          // Fallback to avoid ER_BAD_FIELD_ERROR (like when branch_code is sent)
          queryBuilder.addOrderBy('user.created_at', 'DESC');
        }
      });
    } catch (e) {
      queryBuilder.orderBy('user.created_at', 'DESC');
    }
  } else {
    queryBuilder.orderBy('user.created_at', 'DESC');
  }

  // 2. Search Logic (First Name, Last Name, or ID)
  if (search) {
    queryBuilder.andWhere(
      '(user.first_name LIKE :search OR user.last_name LIKE :search OR CAST(user.id AS CHAR) LIKE :search)',
      { search: `%${search}%` },
    );
  }

  // 3. Status Logic
  if (status) {
    queryBuilder.andWhere('user.status = :status', { status });
  }

  const [data, total] = await queryBuilder.getManyAndCount();

  return { items: data, total }; 
}
}
