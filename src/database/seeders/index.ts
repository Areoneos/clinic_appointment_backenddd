import { DataSource } from 'typeorm';
import { seedCompany } from './company.seeder';
import { seedBranch } from './branch.seeder';
import { seedUsers } from './users.seeder';

export async function runSeeders(dataSource: DataSource): Promise<void> {
  try {
    console.log('🌱 Starting database seeding...\n');

    await seedCompany(dataSource);
    await seedBranch(dataSource);
    await seedUsers(dataSource);

    console.log('\n✅ Database seeding completed successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}
