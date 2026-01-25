import { DataSource } from 'typeorm';
import { Branch } from '../../modules/branch/domain/branch.entity';
import { Company } from '../../modules/company/domain/company.entity';
import { Users } from '../../modules/users/domain/users.entity';

export async function seedBranch(dataSource: DataSource): Promise<void> {
  const branchRepository = dataSource.getRepository(Branch);
  const companyRepository = dataSource.getRepository(Company);
  const userRepository = dataSource.getRepository(Users);

  const company = await companyRepository.findOne({
    where: { company_name: 'Elf Station Inc.' },
  });

  const getUser = await userRepository.findOne({
    where: { email: 'admin@elfstation.com' },
  });

  if (!company) {
    console.log('⚠️  Company not found. Please seed company first.');
    return;
  }

  if (!getUser) console.log('⚠️  User not found!');

  const existingBranch = await branchRepository.findOne({
    where: { branch_code: 'MAIN-001' },
  });

  if (!existingBranch) {
    const branch = branchRepository.create({
      company_id: company.id,
      branch_code: 'Branch-001',
      branch_name: 'Main Branch',
      muni_city: 'General Maxilom, Cebu City',
      province: 'Cebu',
      zipcode: '6000',
      email_add: 'elfstationinc@gmail.com',
      telephone: '(6332)888-9182',
      cellphone: '0912-345-6789',
      date_establishment: new Date('2021-01-01'),
      is_main: true,
      created_by: getUser?.id,
    });

    await branchRepository.save(branch);
    console.log('✅ Branch seeded successfully');
  } else {
    console.log('ℹ️  Branch already exists, skipping seed');
  }
}
