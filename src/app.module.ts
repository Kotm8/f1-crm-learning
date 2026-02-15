import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { DATA_SOURCE_OPTIONS } from './database/data-source-options';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { TeamsModule } from './modules/teams/teams.module';
import { CarsModule } from './modules/cars/cars.module';
import { PilotsModule } from './modules/pilots/pilots.module';
import { FileUploadModule } from './modules/file-upload/file-upload.module';
import { TracksModule } from './modules/tracks/tracks.module';
import { SeasonsModule } from './modules/seasons/seasons.module';
import { SeasonStandingModule } from './modules/season-standings/season-standings.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      ...DATA_SOURCE_OPTIONS,
      autoLoadEntities: true,
    }),
    AuthModule,
    UsersModule,
    TeamsModule,
    CarsModule,
    PilotsModule,
    FileUploadModule,
    TracksModule,
    SeasonsModule,
    SeasonStandingModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
