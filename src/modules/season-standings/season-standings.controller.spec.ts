import { Test, TestingModule } from '@nestjs/testing';
import { SeasonStandingsController } from './season-standings.controller';
import { SeasonStandingsService } from './season-standings.service';

describe('SeasonStandingsController', () => {
  let controller: SeasonStandingsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SeasonStandingsController],
      providers: [SeasonStandingsService],
    }).compile();

    controller = module.get<SeasonStandingsController>(SeasonStandingsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
