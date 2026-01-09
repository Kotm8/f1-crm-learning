import { Module } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { TeamsController } from './teams.controller';
import { FileUploadModule } from 'src/modules/file-upload/file-upload.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Team } from './entities/team.entity';
import { Car } from 'src/modules/cars/entities/car.entity';
import { AuthService } from '../auth/auth.service';
import { JwtStrategy } from '../auth/jwt.strategy';

@Module({
  imports: [
    TypeOrmModule.forFeature([Team, Car]),
    FileUploadModule,   
  ],
  controllers: [TeamsController],
  providers: [TeamsService],
})
export class TeamsModule {}
