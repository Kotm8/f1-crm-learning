import { ApiProperty } from "@nestjs/swagger";
import { IsInt } from "class-validator";

export class CreateSeasonDto {
    @ApiProperty({
        description: 'Year for the season',
        example: 2023,
    })
    @IsInt()
    year: number;

    @ApiProperty({
        description: 'Optional name for the season',
        example: '2023 Season',
    })
    name?: string;
}
