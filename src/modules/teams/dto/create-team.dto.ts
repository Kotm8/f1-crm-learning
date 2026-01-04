import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateTeamDto {
  @ApiProperty({ example: 'Mercedes', description: 'Unique name of the team' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 'Germany', description: 'Country of the team' })
  @IsNotEmpty()
  @IsString()
  country: string;
}
