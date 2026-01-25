import {
  IsString,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsNumber,
  MinLength,
  MaxLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ description: 'Branch ID', example: 1 })
  @IsNumber()
  @IsNotEmpty()
  branch_id: number;

  @ApiProperty({ description: 'Unique user ID', example: 'USR001' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  user_id: string;

  @ApiProperty({ description: 'User email', example: 'user@example.com' })
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @ApiProperty({ description: 'User password', minLength: 6 })
  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  password: string;

  @ApiProperty({ description: 'Last name', example: 'Doe' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  last_name: string;

  @ApiProperty({ description: 'First name', example: 'John' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  first_name: string;

  @ApiPropertyOptional({ description: 'Middle name', example: 'Smith' })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  middle_name?: string;

  @ApiPropertyOptional({ description: 'Suffix', example: 'Jr.' })
  @IsString()
  @IsOptional()
  @MaxLength(10)
  suffix?: string;

  @ApiPropertyOptional({ description: 'Is admin user', default: false })
  @IsBoolean()
  @IsOptional()
  is_admin?: boolean;
}
