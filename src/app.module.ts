import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { DATA_SOURCE_OPTIONS } from './database/data-source-options';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TeamsModule } from './teams/teams.module';
import { CarsModule } from './cars/cars.module';
import { PilotsModule } from './pilots/pilots.module';
import { FileUploadModule } from './file-upload/file-upload.module';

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
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
