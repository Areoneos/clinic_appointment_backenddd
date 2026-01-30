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
    sortBy: string = 'created_at',
    sortOrder: 'ASC' | 'DESC' = 'DESC',
  ) {
    const queryBuilder = this.repository.createQueryBuilder('branch')
      .leftJoinAndSelect('branch.company', 'company') // Connect to the company table
      .skip(skip)
      .take(take);

    // Check if we are sorting by the related company field
    if (sortBy === 'company_short_name') {
      queryBuilder.orderBy('company.short_name', sortOrder);
    } else {
      queryBuilder.orderBy(`branch.${sortBy}`, sortOrder);
    }

    const [data, total] = await queryBuilder.getManyAndCount();
    return { data, total };
  }
}
