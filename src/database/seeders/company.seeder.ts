import { DataSource } from 'typeorm';
import { Company } from '../../modules/company/domain/company.entity';
import { CommonStatusEnum } from '../../common/enums/common-status.enum';
import { Users } from '../../modules/users/domain/users.entity';

export async function seedCompany(dataSource: DataSource): Promise<void> {
  const companyRepository = dataSource.getRepository(Company);
  const userRepository = dataSource.getRepository(Users);

  const existingCompany = await companyRepository.findOne({
    where: { company_name: 'Elf Station Inc.' },
  });
  const getUser = await userRepository.findOne({
    where: { email: 'admin@elfstation.com' },
  });

  if (!getUser) console.log('⚠️  User not found!');

  if (!existingCompany) {
    const company = companyRepository.create({
      company_name: 'Elf Station Inc.',
      short_name: 'elf',
      company_description: 'Elf Station Inc. is software development company',
      status: CommonStatusEnum.ACTIVE,
      created_by: getUser?.id,
    });

    await companyRepository.save(company);
    console.log('✅ Company seeded successfully');
  } else {
    console.log('ℹ️  Company already exists, skipping seed');
  }
}
