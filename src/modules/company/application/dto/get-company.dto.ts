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

  // UPDATED: Matches Company fields
  @ApiPropertyOptional({ 
    description: 'JSON string for sorting: [{"selector":"company_name","desc":true}]',
    example: '[{"selector":"company_name","desc":true}]' 
  })
  @IsOptional()
  @IsString()
  sort?: string;

  // REMOVAL SUGGESTION: If you are using the JSON 'sort' logic above, 
  // you don't actually need sortOrder anymore as 'desc' is inside the JSON.
  @ApiPropertyOptional({ description: 'Order of sorting', enum: ['ASC', 'DESC'], default: 'DESC' })
  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC' = 'DESC';

  // UPDATED: Matches Company search requirements
  @ApiPropertyOptional({ description: 'Search by Company Name or Short Name' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ description: 'Filter by Status' })
  @IsOptional()
  @IsString() 
  status?: string;
}