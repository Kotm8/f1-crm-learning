import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsInt } from "class-validator";

export class SubmitRaceResultDto {
  @ApiProperty({
    description: 'Ordered array of pilot IDs (1st place first)',
    example: [3, 7, 1, 12, 5],
  })
  @IsArray()
  @IsInt({ each: true })
  standings: number[];
}