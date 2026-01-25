import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompanyController } from './presentation/company.controller';
import { CompanyService } from './application/company.service';
import { CompanyRepository } from './infrastructure/repositories/company.repository';
import { Company } from './domain/company.entity';
import { CompanySubscriber } from './infrastructure/subscribers/company.subscriber';

@Module({
  imports: [TypeOrmModule.forFeature([Company])],
  controllers: [CompanyController],
  providers: [CompanyService, CompanyRepository, CompanySubscriber],
  exports: [CompanyService, CompanyRepository],
})
export class CompanyModule {}
