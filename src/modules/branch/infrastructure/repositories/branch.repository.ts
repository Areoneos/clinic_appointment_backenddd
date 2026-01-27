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

  async findAllWithPagination(skip: number, take: number): Promise<{ data: Branch[]; total: number }> {
    const [data, total] = await this.repository.findAndCount({
      skip,
      take,
      // Add sorting here later!
      order: { created_at: 'DESC' } 
    });
  
      return { data, total };
  }
}
