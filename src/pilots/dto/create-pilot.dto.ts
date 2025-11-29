import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreatePilotDto {
    @ApiProperty({ example: 'Max', description: 'Firstname of the pilot' })
    @IsNotEmpty()
    @IsString()
    firstName: string;

    @ApiProperty({ example: 'Verstappen', description: 'Lastname of the pilot' })
    @IsNotEmpty()
    @IsString()
    lastName: string;

    @ApiProperty({ example: 'Netherlands', description: 'Country of origin of the pilot' })
    @IsNotEmpty()
    @IsString()
    country: string;

    @ApiProperty({ example: '33', description: 'Race number of the pilot' })
    @IsNotEmpty()
    @IsNumber()
    raceNumber: number;

    @ApiProperty({ example: '1997', description: 'Birth year of the pilot' })
    @IsNotEmpty()
    @IsNumber()
    year: number;

    @ApiProperty({ example: 1, description: 'ID of the team this pilot belongs to' })
    @IsNotEmpty()
    @IsNumber()
    teamId: number;
}
