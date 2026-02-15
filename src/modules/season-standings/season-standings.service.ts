import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { SeasonStanding } from './entities/season-standings.entity';
import { Repository, DataSource } from 'typeorm';
import { SubmitRaceResultDto } from './dto/submit-race-result.dto';
import { Season } from '../seasons/entities/season.entity';
import { Pilot } from '../pilots/entities/pilot.entity';

const POINTS_TABLE = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

@Injectable()
export class SeasonStandingsService {
  constructor(
    @InjectRepository(SeasonStanding)
    private readonly standingRepository: Repository<SeasonStanding>,
    private readonly dataSource: DataSource,
  ) { }

  async submitRace(seasonId: number, dto: SubmitRaceResultDto) {
    return this.dataSource.transaction(async (manager) => {
      const season = await manager.findOne(Season, { where: { id: seasonId } });
      if (!season) {
        throw new NotFoundException(`Season ${seasonId} not found`);
      }

      for (let i = 0; i < dto.standings.length; i++) {
        const pilotId = dto.standings[i];
        const points = POINTS_TABLE[i] ?? 0;

        const pilot = await manager.findOne(Pilot, { where: { id: pilotId } });
        if (!pilot) {
          throw new NotFoundException(`Pilot ${pilotId} not found`);
        }

        let standing = await manager.findOne(SeasonStanding, {
          where: { seasonId, pilotId },
        });

        if (standing) {
          standing.points += points;
        } else {
          standing = manager.create(SeasonStanding, {
            seasonId,
            pilotId,
            points,
          });
        }

        await manager.save(SeasonStanding, standing);
      }
    });
  }

  async getStandings(seasonId: number): Promise<SeasonStanding[]> {
    const standings = await this.standingRepository.find({
      where: { seasonId },
      relations: ['pilot'],
      order: { points: 'DESC' },
    });

    if (!standings.length) {
      throw new NotFoundException(`No standings found for season ${seasonId}`);
    }

    return standings;
  }

  async clearStandings(seasonId: number) {
    const standings = await this.standingRepository.find({ where: { seasonId } });

    if (!standings.length) {
      throw new NotFoundException(`No standings found for season ${seasonId}`);
    }

    await this.standingRepository.remove(standings);

    return { message: `Standings for season ${seasonId} cleared` };
  }
}