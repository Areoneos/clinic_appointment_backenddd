import { IsString, IsOptional, IsEnum, IsNotEmpty } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CommonStatusEnum } from 'src/common/enums/common-status.enum';

export class CreateCompanyDto {
  @ApiProperty({ description: 'Company name', example: 'ABC Corporation' })
  @IsString()
  @IsNotEmpty()
  company_name: string;

  @ApiPropertyOptional({ description: 'Short name', example: 'ABC Corp' })
  @IsString()
  @IsOptional()
  short_name?: string;

  @ApiPropertyOptional({ description: 'Company description' })
  @IsString()
  @IsOptional()
  company_description?: string;

  @ApiPropertyOptional({ description: 'Company logo URL' })
  @IsString()
  @IsOptional()
  company_logo?: string;

  @ApiPropertyOptional({
    description: 'Status',
    enum: CommonStatusEnum,
    default: CommonStatusEnum.ACTIVE,
  })
  @IsEnum(CommonStatusEnum)
  @IsOptional()
  status?: CommonStatusEnum.ACTIVE | CommonStatusEnum.INACTIVE;
}
