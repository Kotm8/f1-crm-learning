import { Module } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CarsController } from './cars.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Team } from 'src/teams/entities/team.entity';
import { Car } from './entities/car.entity';
import { Pilot } from 'src/pilots/entities/pilot.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Team, Car, Pilot]),
  ],
  controllers: [CarsController],
  providers: [CarsService],
})
export class CarsModule {}
