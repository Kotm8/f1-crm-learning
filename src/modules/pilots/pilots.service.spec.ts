import { Test, TestingModule } from '@nestjs/testing';
import { PilotsService } from './pilots.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Team } from 'src/modules/teams/entities/team.entity';
import { Pilot } from './entities/pilot.entity';
import { Car } from 'src/modules/cars/entities/car.entity';
import { NotFoundException } from '@nestjs/common';

const mockRepo = () => ({
  find: jest.fn(),
  findOne: jest.fn(),
  findOneBy: jest.fn(),
  save: jest.fn(),
  create: jest.fn(),
  remove: jest.fn(),
});

describe('PilotsService', () => {
  let service: PilotsService;
  let teamRepo: ReturnType<typeof mockRepo>;
  let pilotRepo: ReturnType<typeof mockRepo>;
  let carRepo: ReturnType<typeof mockRepo>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PilotsService,
        { provide: getRepositoryToken(Team), useValue: mockRepo() },
        { provide: getRepositoryToken(Pilot), useValue: mockRepo() },
        { provide: getRepositoryToken(Car), useValue: mockRepo() },
      ],
    }).compile();

    service = module.get<PilotsService>(PilotsService);
    teamRepo = module.get(getRepositoryToken(Team));
    pilotRepo = module.get(getRepositoryToken(Pilot));
    carRepo = module.get(getRepositoryToken(Car));

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });


  it('should create a pilot', async () => {
    const dto = {
      firstName: 'Lewis',
      lastName: 'Hamilton',
      country: 'England',
      raceNumber: 44,
      year: 2014,
      teamId: 1,
    };

    const team = { id: 1, name: 'Mercedes' };

    teamRepo.findOneBy.mockResolvedValue(team);
    pilotRepo.create.mockReturnValue({ ...dto, team });
    pilotRepo.save.mockResolvedValue({ id: 10, ...dto, team });

    const result = await service.create(dto);

    expect(teamRepo.findOneBy).toHaveBeenCalledWith({ id: 1 });
    expect(pilotRepo.create).toHaveBeenCalledWith({
      firstName: 'Lewis',
      lastName: 'Hamilton',
      country: 'England',
      raceNumber: 44,
      year: 2014,
      team,
      car: null,
    });
    expect(result).toEqual({ id: 10, ...dto, team });
  });

  it('should throw if team does not exist on create', async () => {
    teamRepo.findOneBy.mockResolvedValue(null);

    await expect(service.create({ teamId: 999 } as any))
      .rejects
      .toThrow(NotFoundException);
  });

  it('should update a pilot profile URL', async () => {
    const pilot = { id: 5, profileUrl: null };
    pilotRepo.findOneBy.mockResolvedValue(pilot);
    pilotRepo.save.mockResolvedValue({
      id: 5,
      profileUrl: 'newphoto.jpg',
    });

    const result = await service.updateProfile(5, 'newphoto.jpg');

    expect(pilotRepo.findOneBy).toHaveBeenCalledWith({ id: 5 });
    expect(pilotRepo.save).toHaveBeenCalledWith({
      id: 5,
      profileUrl: 'newphoto.jpg',
    });
    expect(result).toEqual({ id: 5, profileUrl: 'newphoto.jpg' });
  });

  it('should throw if pilot not found on updateProfile', async () => {
    pilotRepo.findOneBy.mockResolvedValue(null);

    await expect(service.updateProfile(123, 'pic.jpg'))
      .rejects
      .toThrow(NotFoundException);
  });
  it('should return all pilots', async () => {
    const pilots = [{ id: 1 }, { id: 2 }];
    pilotRepo.find.mockResolvedValue(pilots);

    const result = await service.findAll();

    expect(pilotRepo.find).toHaveBeenCalled();
    expect(result).toEqual(pilots);
  });

  it('should return pilots filtered by teamId', async () => {
    pilotRepo.find.mockResolvedValue([{ id: 1 }]);

    const result = await service.findAll(10);

    expect(pilotRepo.find).toHaveBeenCalledWith({
      where: { team: { id: 10 } },
      relations: ['team', 'car'],
      order: { id: 'ASC' },
    });
  });

  it('should return one pilot', async () => {
    const pilot = { id: 3 };
    pilotRepo.findOne.mockResolvedValue(pilot);

    const result = await service.findOne(3);

    expect(pilotRepo.findOne).toHaveBeenCalledWith({
      where: { id: 3 },
      relations: ['team', 'car'],
    });
    expect(result).toEqual(pilot);
  });

  it('should throw NotFoundException when pilot missing', async () => {
    pilotRepo.findOne.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('should update pilot data', async () => {
    const pilot = { id: 5, firstName: 'Old' };
    pilotRepo.findOne.mockResolvedValue(pilot);
    pilotRepo.save.mockResolvedValue({ id: 5, firstName: 'New' });

    const dto = { firstName: 'New' };

    const result = await service.update(5, dto);

    expect(result).toEqual({ id: 5, firstName: 'New' });
  });

  it('should remove a pilot', async () => {
    const pilot = { id: 5 };
    pilotRepo.findOne.mockResolvedValue(pilot);
    pilotRepo.remove.mockResolvedValue(pilot);

    const result = await service.remove(5);

    expect(pilotRepo.remove).toHaveBeenCalledWith(pilot);
    expect(result).toEqual({ message: 'Pilot 5 deleted' });
  });

  it('should throw NotFoundException when pilot missing on remove', async () => {
    pilotRepo.findOne.mockResolvedValue(null);

    await expect(service.remove(50)).rejects.toThrow(NotFoundException);
  });
});
