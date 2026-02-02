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

  async findWithFilters(
    skip: number,
    take: number,
    sort?: string,
    search?: string,
    status?: string,
  ) {
    // 1. Initialize QueryBuilder with 'company' alias
    const queryBuilder = this.repository.createQueryBuilder('company')
      .where('company.deleted_at IS NULL') 
      .skip(skip)
      .take(take);

    // 2. Dynamic Sorting Logic
    if (sort) {
      try {
        const sortOptions = JSON.parse(sort);
        sortOptions.forEach((s: { selector: string; desc: boolean }) => {
          const direction = s.desc ? 'DESC' : 'ASC';
          // Trusts frontend selector (e.g., 'company_name', 'short_name')
          queryBuilder.addOrderBy(`company.${s.selector}`, direction);
        });
      } catch (e) {
        queryBuilder.orderBy('company.created_at', 'DESC');
      }
    } else {
      queryBuilder.orderBy('company.created_at', 'DESC');
    }

    // 3. Search Logic (Company Name or Short Name)
    if (search) {
      queryBuilder.andWhere(
        '(company.company_name LIKE :search OR company.short_name LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // 4. Status Logic
    if (status) {
      queryBuilder.andWhere('company.status = :status', { status });
    }

    const [data, total] = await queryBuilder.getManyAndCount();

    // Consistent with the Branch and User module fix
    return { items: data, total }; 
  }
}
