import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  UseGuards,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { BranchService } from '../application/branch.service';
import { CreateBranchDto } from '../application/dto/create-branch.dto';
import { UpdateBranchDto } from '../application/dto/update-branch.dto';
import { JwtAuthGuard } from '../../auth/infrastructure/guards/jwt-auth.guard';
import { AdminGuard } from '../../auth/infrastructure/guards/admin.guard';
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { Users } from '../../../modules/users/domain/users.entity';
import { GetBranchDto } from '../application/dto/get-branch.dto';

@ApiTags('Branches')
@ApiBearerAuth('JWT-auth')
@Controller('branches')
@UseGuards(JwtAuthGuard)
export class BranchController {
  constructor(private readonly branchService: BranchService) {}

  @Post()
  @UseGuards(AdminGuard)
  @ApiOperation({ summary: 'Create a new branch (Admin only)' })
  @ApiResponse({ status: 201, description: 'Branch successfully created' })
  @ApiResponse({ status: 409, description: 'Branch code already exists' })
  async create(
    @Body() createBranchDto: CreateBranchDto,
    @CurrentUser() currUser: Users,
  ) {
    return this.branchService.create(createBranchDto, currUser);
  }

  @Get()
  @ApiOperation({ summary: 'Get all branches with filters' })
  @ApiResponse({
  status: 200,
  description: 'List of branches retrieved successfully',
  })
  async getBranches(@Query() query: GetBranchDto) {
  const result = await this.branchService.findAll(query);
  
  return result;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a branch by ID' })
  @ApiParam({ name: 'id', type: 'number', description: 'Branch ID' })
  @ApiResponse({ status: 200, description: 'Branch found' })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.branchService.findOne(id);
  }

  @Get('company/:companyId')
  @ApiOperation({ summary: 'Get branches by company' })
  @ApiParam({ name: 'companyId', type: 'number', description: 'Company ID' })
  @ApiResponse({ status: 200, description: 'List of branches in company' })
  async findByCompany(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.branchService.findByCompany(companyId);
  }

  @Get('company/:companyId/main')
  @ApiOperation({ summary: 'Get main branch of a company' })
  @ApiParam({ name: 'companyId', type: 'number', description: 'Company ID' })
  @ApiResponse({ status: 200, description: 'Main branch found' })
  async findMainBranch(@Param('companyId', ParseIntPipe) companyId: number) {
    return this.branchService.findMainBranch(companyId);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  @ApiOperation({ summary: 'Update a branch (Admin only)' })
  @ApiParam({ name: 'id', type: 'number', description: 'Branch ID' })
  @ApiResponse({ status: 200, description: 'Branch successfully updated' })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBranchDto: UpdateBranchDto,
    @CurrentUser() currentUserId: number,
  ) {
    return this.branchService.update(id, updateBranchDto, currentUserId);
  }

  @Delete(':id')
  @UseGuards(AdminGuard)
  @ApiOperation({ summary: 'Soft delete a branch (Admin only)' })
  @ApiParam({ name: 'id', type: 'number', description: 'Branch ID' })
  @ApiResponse({ status: 200, description: 'Branch successfully deleted' })
  @ApiResponse({ status: 404, description: 'Branch not found' })
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() currUser: Users,
  ) {
    return this.branchService.remove(id, currUser);
  }
}
