import { Module } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { TeamsController } from './teams.controller';
import { FileUploadModule } from 'src/file-upload/file-upload.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Team } from './entities/team.entity';
import { Car } from 'src/cars/entities/car.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Team, Car]),
    FileUploadModule,   
  ],
  controllers: [TeamsController],
  providers: [TeamsService],
})
export class TeamsModule {}
