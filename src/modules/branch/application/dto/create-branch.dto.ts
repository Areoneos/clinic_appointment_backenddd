import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsNumber,
  IsEmail,
  IsDateString,
  MaxLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateBranchDto {
  @ApiProperty({ description: 'Company ID', example: 1 })
  @IsNumber()
  @IsNotEmpty()
  company_id: number;

  @ApiProperty({ description: 'Unique branch code', example: 'BR001' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  branch_code: string;

  @ApiProperty({ description: 'Branch name', example: 'Main Branch' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  branch_name: string;

  @ApiPropertyOptional({ description: 'Municipality/City', example: 'Manila' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  muni_city?: string;

  @ApiPropertyOptional({ description: 'Province', example: 'Metro Manila' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  province?: string;

  @ApiPropertyOptional({ description: 'ZIP code', example: '1000' })
  @IsString()
  @IsOptional()
  @MaxLength(10)
  zipcode?: string;

  @ApiPropertyOptional({
    description: 'Email address',
    example: 'branch@company.com',
  })
  @IsEmail()
  @IsOptional()
  email_add?: string;

  @ApiPropertyOptional({
    description: 'Telephone number',
    example: '02-1234-5678',
  })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  telephone?: string;

  @ApiPropertyOptional({
    description: 'Cellphone number',
    example: '0912-345-6789',
  })
  @IsString()
  @IsOptional()
  @MaxLength(20)
  cellphone?: string;

  @ApiPropertyOptional({
    description: 'Date of establishment',
    example: '2020-01-01',
  })
  @IsDateString()
  @IsOptional()
  date_establishment?: string;

  @ApiPropertyOptional({ description: 'Is main branch', default: false })
  @IsBoolean()
  @IsOptional()
  is_main?: boolean;
}
