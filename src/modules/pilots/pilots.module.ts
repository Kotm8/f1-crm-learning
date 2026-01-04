import { Module } from '@nestjs/common';
import { PilotsService } from './pilots.service';
import { PilotsController } from './pilots.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Team } from 'src/modules/teams/entities/team.entity';
import { Car } from 'src/modules/cars/entities/car.entity';
import { FileUploadModule } from 'src/modules/file-upload/file-upload.module';
import { Pilot } from './entities/pilot.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Team, Car, Pilot]),
    FileUploadModule,   
  ],
  controllers: [PilotsController],
  providers: [PilotsService],
})
export class PilotsModule {}
