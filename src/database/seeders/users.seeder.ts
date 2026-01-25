import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Users } from '../../modules/users/domain/users.entity';
import { Branch } from '../../modules/branch/domain/branch.entity';

export async function seedUsers(dataSource: DataSource): Promise<void> {
  const usersRepository = dataSource.getRepository(Users);
  const branchRepository = dataSource.getRepository(Branch);

  const branch = await branchRepository.findOne({
    where: { branch_code: 'Branch-001' },
  });

  if (!branch) {
    console.log('⚠️  Branch not found. Please seed branch first.');
    return;
  }

  // Seed Admin User
  const existingAdmin = await usersRepository.findOne({
    where: { email: 'admin@elfstation.com' },
  });

  if (!existingAdmin) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password', salt);

    const adminUser = usersRepository.create({
      branch_id: branch.id,
      user_id: 'admin_elf',
      email: 'admin@elfstation.com',
      password: hashedPassword,
      last_name: 'Admin',
      first_name: 'System',
      middle_name: null,
      suffix: null,
      is_admin: true,
      salt: salt,
      created_by: null,
    });

    await usersRepository.save(adminUser);
    console.log('✅ Admin user seeded successfully');
    console.log('📧 Email: admin@elfstation.com');
    console.log('🔑 Password: password');
  } else {
    console.log('ℹ️  Admin user already exists, skipping seed');
  }

  // Seed Regular User
  const existingUser = await usersRepository.findOne({
    where: { email: 'user@elfstation.inc' },
  });

  if (!existingUser) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password', salt);

    const regularUser = usersRepository.create({
      branch_id: branch.id,
      user_id: 'user_elf',
      email: 'user@elfstation.inc',
      password: hashedPassword,
      last_name: 'Doe',
      first_name: 'John',
      middle_name: 'Smith',
      suffix: null,
      is_admin: false,
      salt: salt,
      created_by: null,
    });

    await usersRepository.save(regularUser);
    console.log('✅ Regular user seeded successfully');
    console.log('📧 Email: user@elfstation.inc');
    console.log('🔑 Password: password');
  } else {
    console.log('ℹ️  Regular user already exists, skipping seed');
  }
}
