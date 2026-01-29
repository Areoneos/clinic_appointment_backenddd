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

  async findAll(query: GetBranchDto) {
    const { page = 1, limit = 10, sort, search, status } = query;
    const skip = (page - 1) * limit;

    // Change 'data' to 'items' to match the repository's new return key
    const { items, total } = await this.branchRepository.findWithFilters(
      skip, 
      limit, 
      sort, 
      search, 
      status
    );

    return {
      items, // This now matches the flattened structure we want
      total,
      page: Number(page),
      limit: Number(limit),
    };
  }

  async findOne(id: number): Promise<Branch> {
    const branch = await this.branchRepository.findWithCompany(id);

    // Guard Clause: If the branch doesn't exist, tell the user
    if (!branch) {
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
    // 1. Fetch the branch
    const branch = await this.branchRepository.findWithCompany(id);

    // 2. THE GUARD: Fixes the 'branch' is possibly 'null' error
    if (!branch) {
      throw new NotFoundException(`Branch with ID ${id} not found`);
    }

    // 3. Check for duplicate branch code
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

    // 4. Merge changes and save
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
