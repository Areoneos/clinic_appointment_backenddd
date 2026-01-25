import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './domain/users.entity';
import { UserService } from './application/user.service';
import { UserRepository } from './infrastructure/repositories/user.repository';
import { UserController } from './presentation/user.controller';
import { UsersSubscriber } from './infrastructure/subscribers/users.subscriber';

@Module({
  imports: [TypeOrmModule.forFeature([Users])],
  controllers: [UserController],
  providers: [UserService, UserRepository, UsersSubscriber],
  exports: [UserService, UserRepository],
})
export class UserModule {}
