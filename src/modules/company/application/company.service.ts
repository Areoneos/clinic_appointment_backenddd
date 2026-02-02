import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { CompanyRepository } from '../infrastructure/repositories/company.repository';
import { Company } from '../domain/company.entity';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { BusinessException } from '../../../common/errors/business-exception';
import { ErrorCode } from '../../../common/errors/error-codes.enum';
import { Users } from '../../../modules/users/domain/users.entity';
import { GetCompanyDto } from './dto/get-company.dto';

@Injectable()
export class CompanyService {
  constructor(private readonly companyRepository: CompanyRepository) {}

  async create(
    createCompanyDto: CreateCompanyDto,
    created_by: Users,
  ): Promise<Company> {
    const companyData = {
      ...createCompanyDto,
      created_by,
    };
    return this.companyRepository.create(companyData);
  }

  async findAll(query: GetCompanyDto) {
      const { page = 1, limit = 10, sort, search, status } = query;
      const skip = (page - 1) * limit;
  
      const { items, total } = await this.companyRepository.findWithFilters(
        skip, 
        limit, 
        sort, 
        search, 
        status
      );
  
      return {
        items, 
        total,
        page: Number(page),
        limit: Number(limit),
      };
    }

  async findOne(id: number): Promise<Company> {
    const company = await this.companyRepository.findById(id);
    if (!company || company.deleted_at) {
      throw new NotFoundException(`Company with ID ${id} not found`);
    }
    return company;
  }

  async update(
    id: number,
    updateCompanyDto: UpdateCompanyDto,
    updatedBy?: any,
  ): Promise<Company> {
    const company = await this.companyRepository.findOne({ where: { id } });
    
    if (!company) {
      throw new NotFoundException(`Company with ID ${id} not found`);
    }

    const userId = typeof updatedBy === 'object' ? updatedBy.id : updatedBy;

    const updatedData: Partial<Company> = {
      ...updateCompanyDto,
      // REMOVED: date_establishment logic is gone to keep the schema clean
      updated_by: userId || company.updated_by,
    };

    Object.assign(company, updatedData);
    return this.companyRepository.save(company);
  }

  async remove(id: Company['id'], deleted_by?: Users) {
    const company = await this.companyRepository.findById(id);

    if (!company || company.deleted_at) {
      throw new BusinessException(
        `Company doesn't exist!`,
        ErrorCode.RESOURCE_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }

    await this.companyRepository.softDelete(id, deleted_by);

    return { company };
  }
}
