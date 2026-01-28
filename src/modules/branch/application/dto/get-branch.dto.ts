import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsInt, Min, IsString, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class GetBranchDto {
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
  enum: ['branch_name', 'company_short_name', 'created_at'], 
  default: 'created_at' 
  })
  @IsOptional()
  @IsIn(['branch_name', 'company_short_name', 'created_at'])
  sortBy?: string = 'created_at';

  @ApiPropertyOptional({ 
    enum: ['ASC', 'DESC'], 
    default: 'DESC' 
  })
  @IsOptional() 
  @IsIn(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC' = 'DESC';
}