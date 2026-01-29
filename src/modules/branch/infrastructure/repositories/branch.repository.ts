import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Branch } from '../../domain/branch.entity';
import { BaseBranchRepository } from './base-branch.repository';

@Injectable()
export class BranchRepository extends BaseBranchRepository<Branch> {
  constructor(
    @InjectRepository(Branch)
    private readonly branchRepository: Repository<Branch>,
  ) {
    super(branchRepository);
  }

  async findByCode(branchCode: string): Promise<Branch | null> {
    return this.findOne({
      where: { branch_code: branchCode, deleted_at: IsNull() },
    });
  }

  async findByCompany(companyId: number): Promise<Branch[]> {
    return this.find({
      where: { company_id: companyId, deleted_at: IsNull() },
    });
  }

  async findMainBranch(companyId: number): Promise<Branch | null> {
    return this.findOne({
      where: { company_id: companyId, is_main: true, deleted_at: IsNull() },
    });
  }

  async findWithCompany(id: number): Promise<Branch | null> {
    return this.repository.findOne({
      where: { id, deleted_at: IsNull() },
      relations: ['company'],
    });
  }

  async findAllWithRelations(): Promise<Branch[]> {
    return this.repository.find({
      where: { deleted_at: IsNull() },
      relations: ['company'],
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
    const queryBuilder = this.repository.createQueryBuilder('branch')
      .leftJoinAndSelect('branch.company', 'company')
      .where('branch.deleted_at IS NULL') 
      .skip(skip)
      .take(take);

    // 1. Dynamic Sorting Logic
    if (sort) {
      try {
        const sortOptions = JSON.parse(sort);
        sortOptions.forEach((s: { selector: string; desc: boolean }) => {
          const direction = s.desc ? 'DESC' : 'ASC';
          
          if (s.selector === 'company_short_name') {
            queryBuilder.addOrderBy('company.short_name', direction);
          } else {
            // Trusts frontend selector for dynamic column sorting
            queryBuilder.addOrderBy(`branch.${s.selector}`, direction);
          }
        });
      } catch (e) {
        queryBuilder.orderBy('branch.created_at', 'DESC');
      }
    } else {
      queryBuilder.orderBy('branch.created_at', 'DESC');
    }

    // 2. Search Logic (Branch Name or Branch Code)
    if (search) {
      queryBuilder.andWhere(
        '(branch.branch_name LIKE :search OR branch.branch_code LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // 3. Status Logic
    if (status) {
      queryBuilder.andWhere('branch.status = :status', { status });
    }

    const [data, total] = await queryBuilder.getManyAndCount();

    // Renaming 'data' to 'items' here helps fix the double-data issue in the interceptor
    return { items: data, total }; 
  }
}
