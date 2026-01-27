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
  Query,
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
import { CurrentUser } from '../../../common/decorators/current-user.decorator';
import { Users } from '../../../modules/users/domain/users.entity';
import { GetCompanyDto } from '../application/dto/get-company.dto';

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
    @CurrentUser() currUsers: Users,
  ): Promise<Company> {
    return this.companyService.create(createCompanyDto, currUsers);
  }

  @Get()
  @ApiOperation({ summary: 'Get all companies with pagination' })
  @ApiResponse({
    status: 200,
    description: 'List of companies retrieved successfully',
  })
  async getCompanies(@Query() query: GetCompanyDto) {
    return this.companyService.findAll(query);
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
    @CurrentUser() currUser: Users,
  ): Promise<Company> {
    return this.companyService.update(id, updateCompanyDto, currUser);
  }

  @Delete(':id')
  @UseGuards(AdminGuard)
  @ApiOperation({ summary: 'Soft delete a company (Admin only)' })
  @ApiParam({ name: 'id', type: 'number', description: 'Company ID' })
  async remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() currUser: Users,
  ) {
    return this.companyService.remove(id, currUser);
  }
}
