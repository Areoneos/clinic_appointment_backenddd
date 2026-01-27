import {
  HttpStatus,
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { BranchRepository } from '../infrastructure/repositories/branch.repository';
import { Branch } from '../domain/branch.entity';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';
import { BusinessException } from '../../../common/errors/business-exception';
import { ErrorCode } from '../../../common/errors/error-codes.enum';
import { Users } from '../../../modules/users/domain/users.entity';
import { GetBranchDto } from './dto/get-branch.dto';

@Injectable()
export class BranchService {
  constructor(private readonly branchRepository: BranchRepository) {}

  async create(
    createBranchDto: CreateBranchDto,
    createdBy?: Users,
  ): Promise<Branch> {
    // Check for duplicate branch code
    const existingCode = await this.branchRepository.findByCode(
      createBranchDto.branch_code,
    );
    if (existingCode) {
      throw new ConflictException('Branch code already exists');
    }

    const branchData = {
      ...createBranchDto,
      created_by: createdBy?.id,
    };

    return this.branchRepository.create(branchData);
  }

  async findAll(query: GetBranchDto): Promise<{ data: Branch[]; total: number }> {
    const { page = 1, limit = 10 } = query;
    
    // Skip logic: If you're on page 2 with a limit of 10, skip the first 10.
    const skip = (page - 1) * limit;
  
    return this.branchRepository.findAllWithPagination(skip, limit);
  }

  async findOne(id: number): Promise<Branch> {
    const branch = await this.branchRepository.findById(id);
    if (!branch || branch.deleted_at) {
      throw new NotFoundException(`Branch with ID ${id} not found`);
    }
    return branch;
  }

  async findByCompany(companyId: number): Promise<Branch[]> {
    return this.branchRepository.findByCompany(companyId);
  }

  async findMainBranch(companyId: number): Promise<Branch | null> {
    return this.branchRepository.findMainBranch(companyId);
  }

  async update(
    id: number,
    updateBranchDto: UpdateBranchDto,
    updatedBy?: number,
  ): Promise<Branch> {
    const branch = await this.findOne(id);

    // Check for duplicate branch code if being updated
    if (
      updateBranchDto.branch_code &&
      updateBranchDto.branch_code !== branch.branch_code
    ) {
      const existingCode = await this.branchRepository.findByCode(
        updateBranchDto.branch_code,
      );
      if (existingCode) {
        throw new ConflictException('Branch code already exists');
      }
    }

    Object.assign(branch, updateBranchDto, { updated_by: updatedBy });
    return this.branchRepository.save(branch);
  }

  async remove(id: number, deleted_by?: Users) {
    const branch = await this.branchRepository.findById(id);

    if (!branch || branch.deleted_at) {
      throw new BusinessException(
        `Branch doesn't exist!`,
        ErrorCode.RESOURCE_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }

    await this.branchRepository.softDelete(id, deleted_by);

    return { branch };
  }
}
