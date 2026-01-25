import { HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { CompanyRepository } from '../infrastructure/repositories/company.repository';
import { Company } from '../domain/company.entity';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { BusinessException } from 'src/common/errors/business-exception';
import { ErrorCode } from 'src/common/errors/error-codes.enum';

@Injectable()
export class CompanyService {
  constructor(private readonly companyRepository: CompanyRepository) {}

  async create(createCompanyDto: CreateCompanyDto, createdBy?: number): Promise<Company> {
    const companyData = {
      ...createCompanyDto,
      created_by: createdBy || null,
    };
    return this.companyRepository.create(companyData);
  }

  async findAll(): Promise<Company[]> {
    return this.companyRepository.findAll();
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
    updatedBy?: number,
  ): Promise<Company> {
    const company = await this.findOne(id);
    Object.assign(company, updateCompanyDto, { updated_by: updatedBy });
    return this.companyRepository.save(company);
  }

  async remove(id: Company['id'], deletedBy?: number) {
    const company = await this.companyRepository.findById(id);

    if (!company || company.deleted_at) {
      throw new BusinessException(
        `Company doesn't exist!`,
        ErrorCode.RESOURCE_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }

    await this.companyRepository.softDelete(id, deletedBy);

    return { company };
  }
}
