import { Test, TestingModule } from '@nestjs/testing';
import { CarsController } from './cars.controller';
import { CarsService } from './cars.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Team } from 'src/modules/teams/entities/team.entity';
import { Pilot } from 'src/modules/pilots/entities/pilot.entity';
import { Car } from './entities/car.entity';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/modules/auth/roles.guard';
import { CreateCarDto } from './dto/create-car.dto';

const mockRepo = () => ({
  find: jest.fn(),
  findOne: jest.fn(),
  save: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

const mockCarsService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('CarsController', () => {
  let controller: CarsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CarsController],
      providers: [
        {
          provide: CarsService,
          useValue: mockCarsService,
        },
        { provide: getRepositoryToken(Team), useValue: mockRepo() },
        { provide: getRepositoryToken(Pilot), useValue: mockRepo() },
        { provide: getRepositoryToken(Car), useValue: mockRepo() },
      ],
    })
      .overrideGuard(JwtAuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RolesGuard)
      .useValue({ canActivate: () => true })
      .compile();

    controller = module.get<CarsController>(CarsController);

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
  it('should return all cars', async () => {
    mockCarsService.findAll.mockResolvedValue(['car1', 'car2']);

    const result = await controller.findAll();

    expect(mockCarsService.findAll).toHaveBeenCalled();
    expect(result).toEqual(['car1', 'car2']);
  });
  it('should create a car', async () => {
    const dto: CreateCarDto = {
      name: 'Ferrari',
      code: 'F123',
      year: 2024,
      teamId: 1,
      pilotId: 2,
    };
    mockCarsService.create.mockResolvedValue({ id: 1, ...dto });

    const result = await controller.create(dto);

    expect(mockCarsService.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 1, ...dto });
  });
  it('should return one car', async () => {
    mockCarsService.findOne.mockResolvedValue({ id: 3 });

    const result = await controller.findOne('3');

    expect(mockCarsService.findOne).toHaveBeenCalledWith(3);
    expect(result).toEqual({ id: 3 });
  });
  it('should update a car', async () => {
    const dto = { name: 'Updated' };

    mockCarsService.update.mockResolvedValue({ id: 5, ...dto });

    const result = await controller.update('5', dto);

    expect(mockCarsService.update).toHaveBeenCalledWith(5, dto);
    expect(result).toEqual({ id: 5, ...dto });
  });
  it('should remove a car', async () => {
    mockCarsService.remove.mockResolvedValue({ affected: 1 });

    const result = await controller.remove('7');

    expect(mockCarsService.remove).toHaveBeenCalledWith(7);
    expect(result).toEqual({ affected: 1 });
  });
});
