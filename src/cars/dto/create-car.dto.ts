import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateCarDto {    
    @ApiProperty({ example: 'RB21', description: 'Name of the Car' })
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty({ example: 'RB21', description: 'Code of the Car' })
    @IsNotEmpty()
    @IsString()
    code: string;

    @ApiProperty({ example: '2025', description: 'Year of the car model' })
    @IsNotEmpty()
    @IsNumber()
    year: number;
    
    @ApiProperty({ example: 1, description: 'ID of the team this car belongs to' })
    @IsNotEmpty()
    @IsNumber()
    teamId: number;

    @ApiProperty({ example: 1, description: 'ID of the pilot assigned to this car' })
    @IsNotEmpty()
    @IsNumber()
    pilotId: number;

    
}

