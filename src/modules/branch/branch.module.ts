import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Branch } from './domain/branch.entity';
import { BranchService } from './application/branch.service';
import { BranchRepository } from './infrastructure/repositories/branch.repository';
import { BranchController } from './presentation/branch.controller';
import { BranchSubscriber } from './infrastructure/subscribers/branch.subscriber';

@Module({
  imports: [TypeOrmModule.forFeature([Branch])],
  controllers: [BranchController],
  providers: [BranchService, BranchRepository, BranchSubscriber],
  exports: [BranchService, BranchRepository],
})
export class BranchModule {}
