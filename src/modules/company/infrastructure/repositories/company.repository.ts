import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Company } from '../../domain/company.entity';
import { BaseRepository } from 'src/common/base/base.repository';
import { CommonStatusEnum } from 'src/common/enums/common-status.enum';

@Injectable()
export class CompanyRepository extends BaseRepository<Company> {
  constructor(
    @InjectRepository(Company)
    private readonly companyRepository: Repository<Company>,
  ) {
    super(companyRepository);
  }

  async findByStatus(
    status: CommonStatusEnum.ACTIVE | CommonStatusEnum.INACTIVE,
  ): Promise<Company[]> {
    return this.find({ where: { status } });
  }

  async findByName(companyName: string): Promise<Company | null> {
    return this.findOne({ where: { company_name: companyName } });
  }

  async findAllWithPagination(skip: number, take: number): Promise<{ data: Company[]; total: number }> {
  const [data, total] = await this.repository.findAndCount({
    skip,
    take,
    // Add sorting here later!
    order: { created_at: 'DESC' } 
  });

    return { data, total };
  }
}
