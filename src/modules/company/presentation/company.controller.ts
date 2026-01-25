import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { CompanyService } from '../application/company.service';
import { CreateCompanyDto } from '../application/dto/create-company.dto';
import { UpdateCompanyDto } from '../application/dto/update-company.dto';
import { Company } from '../domain/company.entity';
import { JwtAuthGuard } from '../../auth/infrastructure/guards/jwt-auth.guard';
import { AdminGuard } from '../../auth/infrastructure/guards/admin.guard';
import { CurrentUser } from 'src/common/decorators/current-user.decorator';

@ApiTags('Companies')
@ApiBearerAuth('JWT-auth')
@Controller('companies')
@UseGuards(JwtAuthGuard)
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Post()
  @UseGuards(AdminGuard)
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new company (Admin only)' })
  @ApiResponse({
    status: 201,
    description: 'Company successfully created',
    type: Company,
  })
  async create(
    @Body() createCompanyDto: CreateCompanyDto,
    @CurrentUser('id') currentUserId: number,
  ): Promise<Company> {
    return this.companyService.create(createCompanyDto, currentUserId);
  }

  @Get()
  @ApiOperation({ summary: 'Get all companies' })
  @ApiResponse({
    status: 200,
    description: 'List of all companies',
    type: [Company],
  })
  async findAll(): Promise<Company[]> {
    return this.companyService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a company by ID' })
  @ApiParam({ name: 'id', type: 'number', description: 'Company ID' })
  @ApiResponse({
    status: 200,
    description: 'Company found',
    type: Company,
  })
  @ApiResponse({ status: 404, description: 'Company not found' })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Company> {
    return this.companyService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  @ApiOperation({ summary: 'Update a company (Admin only)' })
  @ApiParam({ name: 'id', type: 'number', description: 'Company ID' })
  @ApiResponse({
    status: 200,
    description: 'Company successfully updated',
    type: Company,
  })
  @ApiResponse({ status: 404, description: 'Company not found' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCompanyDto: UpdateCompanyDto,
    @CurrentUser('id') currentUserId: number,
  ): Promise<Company> {
    return this.companyService.update(id, updateCompanyDto, currentUserId);
  }

  @Delete(':id')
  @UseGuards(AdminGuard)
  @ApiOperation({ summary: 'Soft delete a company (Admin only)' })
  @ApiParam({ name: 'id', type: 'number', description: 'Company ID' })
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser('id') currentUserId: number,
  ) {
    return this.companyService.remove(id, currentUserId);
  }
}
