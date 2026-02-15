import { Module } from '@nestjs/common';
import { SeasonStandingsService } from './season-standings.service';
import { SeasonStandingsController } from './season-standings.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SeasonStanding } from './entities/season-standings.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([SeasonStanding]),
  ],
  controllers: [SeasonStandingsController],
  providers: [SeasonStandingsService],
})
export class SeasonStandingModule {}
