import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsInt, IsString, Length, Max, Min, } from "class-validator";
import { TrackType } from "../entities/track.entity";

export class CreateTrackRequestDto {
    @ApiProperty({
        description: 'Unique name for the track',
        example: 'Monaco Grand Prix Circuit',
        minLength: 1,
        maxLength: 128,
    })
    @IsString()
    @Length(1, 128)
    name: string;

    @ApiProperty({
        description: 'Type of the track',
        enum: TrackType,
        example: TrackType.RACE,
    })
    @IsEnum(TrackType)
    type: TrackType;

    @ApiProperty({
        description: 'Country where the track is located',
        example: 'Monaco',
    })
    @IsString()
    country: string;

    @ApiProperty({
        description: 'Year the track was added',
        example: 2020,
    })
    @IsInt()
    @Min(1900)
    @Max(2050)
    yearAdded: number;

    @ApiProperty({
        description: 'Length of the track in kilometers',
        example: 3.337,
    })
    @IsInt()
    @Min(1)
    lengthKm: number;

    @ApiProperty({
        description: 'Amount of turns on the track',
        example: 19,
    })
    @IsInt()
    @Min(1)
    turns: number;
}
