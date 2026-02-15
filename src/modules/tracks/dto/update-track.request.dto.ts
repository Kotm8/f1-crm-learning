import { PartialType } from '@nestjs/swagger';
import { CreateTrackRequestDto } from './create-track.request.dto';

export class UpdateTrackRequestDto extends PartialType(CreateTrackRequestDto) {}
