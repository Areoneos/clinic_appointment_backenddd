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
    description: 'Field to sort by', 
    enum: ['id', 'last_name', 'first_name', 'created_at'], 
    default: 'id' 
  })
  @IsOptional()
  @IsString()
  @IsIn(['id', 'last_name', 'first_name', 'created_at'])
  sortBy?: string = 'id';

  @ApiPropertyOptional({ 
    enum: ['ASC', 'DESC'],
    default: 'ASC' 
  })
  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  sortOrder?: 'ASC' | 'DESC' = 'ASC';
}