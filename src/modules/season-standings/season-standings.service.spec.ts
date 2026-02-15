import { Test, TestingModule } from '@nestjs/testing';
import { SeasonStandingsService } from './season-standings.service';

describe('SeasonStandingsService', () => {
  let service: SeasonStandingsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SeasonStandingsService],
    }).compile();

    service = module.get<SeasonStandingsService>(SeasonStandingsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
