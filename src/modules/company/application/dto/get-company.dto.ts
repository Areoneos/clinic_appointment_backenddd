import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsInt, Min, IsString, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class GetCompanyDto {
  @ApiPropertyOptional({ 
    description: 'The page number to retrieve', 
    default: 1, 
    minimum: 1 
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ 
    description: 'Number of items per page', 
    default: 10, 
    minimum: 1 
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;

  @ApiPropertyOptional({ 
  description: 'Field to sort by', 
  enum: ['company_name', 'short_name', 'created_at'], // Added your superior's requirements
  default: 'created_at' 
  })
  @IsOptional()
  @IsIn(['company_name', 'short_name', 'created_at'])
  sortBy?: string = 'created_at';

  @ApiPropertyOptional({ description: 'Order of sorting', enum: ['ASC', 'DESC'], default: 'DESC' })
  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC' = 'DESC';
}