import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsInt, Min, IsString, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class GetUserDto {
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
    description: 'JSON string for sorting: [{"selector":"branch_code","desc":true}]',
    example: '[{"selector":"branch_code","desc":true}]' 
  })
  @IsOptional()
  @IsString()
  sort?: string; 

  @ApiPropertyOptional({ description: 'Search by Last name, First name, UserID, or Status' })
  @IsOptional()
  @IsString()
  search?: string; 

  @ApiPropertyOptional({ description: 'Filter by Status' })
  @IsOptional()
  @IsString() 
  status?: string;
}