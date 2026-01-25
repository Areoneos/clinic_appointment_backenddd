import { AppDataSource } from '../data-source';
import { runSeeders } from './index';

async function bootstrap() {
  try {
    console.log('🔄 Initializing database connection...');
    await AppDataSource.initialize();
    console.log('✅ Database connection established\n');

    await runSeeders(AppDataSource);

    await AppDataSource.destroy();
    console.log('\n✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during seeding:', error);
    process.exit(1);
  }
}

bootstrap();
