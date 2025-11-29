import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateCarDto } from './create-car.dto';

export class UpdateCarDto extends PartialType(
  OmitType(CreateCarDto, ['teamId', 'pilotId'] as const)
) {}
