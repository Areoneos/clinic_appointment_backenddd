import {
  HttpStatus,
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { UserRepository } from '../infrastructure/repositories/user.repository';
import { Users } from '../domain/users.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { BusinessException } from 'src/common/errors/business-exception';
import { ErrorCode } from 'src/common/errors/error-codes.enum';
import { GetUserDto } from './dto/get-user.dto';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async create(
    createUserDto: CreateUserDto,
    createdBy?: Users,
  ): Promise<Users> {
    // Check for duplicate email
    const existingEmail = await this.userRepository.findByEmail(
      createUserDto.email,
    );
    if (existingEmail) {
      throw new ConflictException('Email already exists');
    }

    // Check for duplicate user_id
    const existingUserId = await this.userRepository.findByUserId(
      createUserDto.user_id,
    );
    if (existingUserId) {
      throw new ConflictException('User ID already exists');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);

    const userData = {
      ...createUserDto,
      password: hashedPassword,
      salt,
      created_by: createdBy || null,
    };

    return this.userRepository.create(userData);
  }

  async findAll(query: GetUserDto) {
    const { 
      page = 1, 
      limit = 10, 
      sort,   
      search, 
      status 
    } = query;

    const skip = (page - 1) * limit;

    const { items, total } = await this.userRepository.findWithFilters(
      skip, 
      limit, 
      sort, 
      search, 
      status
    );

    return { items, total, page, limit };
  }

  async findById(id: number): Promise<Users | null> {
    return this.userRepository.findById(id);
  }

  async findOne(id: number): Promise<Users> {
    const user = await this.userRepository.findById(id);
    if (!user || user.deleted_at) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<Users | null> {
    return this.userRepository.findByEmail(email);
  }

  async findByUserId(userId: string): Promise<Users | null> {
    return this.userRepository.findByUserId(userId);
  }

  async update(
    id: number,
    updateUserDto: UpdateUserDto,
    updatedBy?: any,
  ): Promise<Users> {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException(`User #${id} not found`);

    // Check for duplicate email if being updated
    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const existingEmail = await this.userRepository.findByEmail(
        updateUserDto.email,
      );
      if (existingEmail) {
        throw new ConflictException('Email already exists');
      }
    }

    // Check for duplicate user_id if being updated
    if (updateUserDto.user_id && updateUserDto.user_id !== user.user_id) {
      const existingUserId = await this.userRepository.findByUserId(
        updateUserDto.user_id,
      );
      if (existingUserId) {
        throw new ConflictException('User ID already exists');
      }
    }

    // Hash password if being updated
    if (updateUserDto.password) {
      const salt = await bcrypt.genSalt(10);
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, salt);
      updateUserDto['salt'] = salt;
    }

    const actingUserId = typeof updatedBy === 'object' ? updatedBy.id : updatedBy;

    Object.assign(user, updateUserDto, { 
      updated_by: actingUserId || user.updated_by 
    });
    return this.userRepository.save(user);
  }

  async remove(id: number, deleted_by?: Users) {
    const user = await this.userRepository.findById(id);

    if (!user || user.deleted_at) {
      throw new BusinessException(
        `User doesn't exist!`,
        ErrorCode.RESOURCE_NOT_FOUND,
        HttpStatus.NOT_FOUND,
      );
    }

    await this.userRepository.softDelete(id, deleted_by);

    return { user };
  }

  async findByBranch(branchId: number): Promise<Users[]> {
    return this.userRepository.findByBranch(branchId);
  }
}
