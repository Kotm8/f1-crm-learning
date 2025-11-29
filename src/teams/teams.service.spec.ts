import { Test, TestingModule } from '@nestjs/testing';
import { TeamsService } from './teams.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Team } from './entities/team.entity';
import { BadRequestException, NotFoundException } from '@nestjs/common';

const mockTeamRepo = () => ({
  find: jest.fn(),
  findOne: jest.fn(),
  findOneBy: jest.fn(),
  save: jest.fn(),
  create: jest.fn(),
  remove: jest.fn(),
});

describe('TeamsService', () => {
  let service: TeamsService;
  let teamRepo: ReturnType<typeof mockTeamRepo>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TeamsService,
        { provide: getRepositoryToken(Team), useValue: mockTeamRepo() },
      ],
    }).compile();

    service = module.get<TeamsService>(TeamsService);
    teamRepo = module.get(getRepositoryToken(Team));

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
  
  it('should create a team', async () => {
    const dto = { 
      name: 'Ferrari',
      country: 'Spain'
    };

    teamRepo.findOne.mockResolvedValue(null);
    teamRepo.create.mockReturnValue(dto);
    teamRepo.save.mockResolvedValue({ id: 1, ...dto });

    const result = await service.create(dto);

    expect(teamRepo.findOne).toHaveBeenCalledWith({ where: { name: 'Ferrari' } });
    expect(teamRepo.create).toHaveBeenCalledWith(dto);
    expect(teamRepo.save).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 1, name: 'Ferrari', country: 'Spain' });
  });

  it('should throw when team name already exists', async () => {
    const dto = { 
      name: 'Mercedes',
      country: 'Germany'
    };
    teamRepo.findOne.mockResolvedValue({ id: 1, name: 'Mercedes' });

    await expect(service.create(dto)).rejects.toThrow(BadRequestException);
  });

  it('should update a team logo', async () => {
    const team = { id: 5, name: 'McLaren', logoUrl: null };

    teamRepo.findOneBy.mockResolvedValue(team);
    teamRepo.save.mockResolvedValue({ id: 5, logoUrl: 'new.png' });

    const result = await service.updateLogo(5, 'new.png');

    expect(teamRepo.findOneBy).toHaveBeenCalledWith({ id: 5 });
    expect(teamRepo.save).toHaveBeenCalledWith({ id: 5, name: 'McLaren', logoUrl: 'new.png' });
    expect(result).toEqual({ id: 5, logoUrl: 'new.png' });
  });

  it('should throw if updating logo for non-existent team', async () => {
    teamRepo.findOneBy.mockResolvedValue(null);

    await expect(service.updateLogo(10, 'logo.png')).rejects.toThrow(NotFoundException);
  });

  it('should return all teams', async () => {
    const teams = [{ id: 1 }, { id: 2 }];
    teamRepo.find.mockResolvedValue(teams);

    const result = await service.findAll();

    expect(teamRepo.find).toHaveBeenCalledWith({
      relations: ['cars', 'pilots'],
      order: { id: 'ASC' },
    });

    expect(result).toEqual(teams);
  });

  it('should find one team', async () => {
    const team = { id: 7 };
    teamRepo.findOne.mockResolvedValue(team);

    const result = await service.findOne(7);

    expect(teamRepo.findOne).toHaveBeenCalledWith({
      where: { id: 7 },
      relations: ['cars', 'pilots'],
    });

    expect(result).toEqual(team);
  });

  it('should throw NotFoundException if team does not exist', async () => {
    teamRepo.findOne.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('should update a team', async () => {
    const team = { id: 5, name: 'OldName' };
    teamRepo.findOne.mockResolvedValue(team);
    teamRepo.save.mockResolvedValue({ id: 5, name: 'NewName' });

    const dto = { name: 'NewName' };

    const result = await service.update(5, dto);

    expect(teamRepo.save).toHaveBeenCalledWith({ id: 5, name: 'NewName' });
    expect(result).toEqual({ id: 5, name: 'NewName' });
  });

  it('should remove a team', async () => {
    const team = { id: 3 };
    teamRepo.findOne.mockResolvedValue(team);
    teamRepo.remove.mockResolvedValue(team);

    const result = await service.remove(3);

    expect(teamRepo.remove).toHaveBeenCalledWith(team);
    expect(result).toEqual({ message: 'Team 3 deleted' });
  });

  it('should throw NotFoundException if removing non-existent team', async () => {
    teamRepo.findOne.mockResolvedValue(null);

    await expect(service.remove(77)).rejects.toThrow(NotFoundException);
  });
});
