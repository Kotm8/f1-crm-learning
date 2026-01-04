import { Test, TestingModule } from '@nestjs/testing';
import { CarsService } from './cars.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Team } from 'src/modules/teams/entities/team.entity';
import { Pilot } from 'src/modules/pilots/entities/pilot.entity';
import { Car } from './entities/car.entity';
import { NotFoundException } from '@nestjs/common';

const mockRepo = () => ({
  find: jest.fn(),
  findOne: jest.fn(),
  save: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

describe('CarsService', () => {
  let service: CarsService;
  let carRepo: ReturnType<typeof mockRepo>;
  let pilotRepo: ReturnType<typeof mockRepo>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CarsService,
        { provide: getRepositoryToken(Team), useValue: mockRepo() },
        { provide: getRepositoryToken(Pilot), useValue: mockRepo() },
        { provide: getRepositoryToken(Car), useValue: mockRepo() },
      ],
    }).compile();

    service = module.get<CarsService>(CarsService);
    carRepo = module.get(getRepositoryToken(Car));
    pilotRepo = module.get(getRepositoryToken(Pilot));

    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
  it('should create a car and assign it to a pilot', async () => {
    const dto = {
      name: 'Ferrari',
      code: 'F123',
      year: 2024,
      teamId: 1,
      pilotId: 2,
    };

    const savedCar = { id: 1, ...dto };

    carRepo.save.mockResolvedValue(savedCar);

    const result = await service.create(dto);

    expect(carRepo.save).toHaveBeenCalledWith({
      name: dto.name,
      code: dto.code,
      year: dto.year,
      team: { id: dto.teamId },
    });

    expect(pilotRepo.update).toHaveBeenCalledWith(dto.pilotId, {
      car: savedCar,
    });

    expect(result).toEqual(savedCar);
  });
  it('should return all cars', async () => {
    const cars = [{ id: 1 }, { id: 2 }];
    carRepo.find.mockResolvedValue(cars);

    const result = await service.findAll();

    expect(carRepo.find).toHaveBeenCalled();
    expect(result).toEqual(cars);
  });

  it('should filter cars by teamId', async () => {
    const cars = [{ id: 1 }];
    carRepo.find.mockResolvedValue(cars);

    const result = await service.findAll(5);

    expect(carRepo.find).toHaveBeenCalledWith({
      where: { team: { id: 5 } },
      relations: ['team', 'pilot'],
      order: { id: 'ASC' },
    });
  });
  it('should return one car', async () => {
    const car = { id: 3 };
    carRepo.findOne.mockResolvedValue(car);

    const result = await service.findOne(3);

    expect(carRepo.findOne).toHaveBeenCalledWith({
      where: { id: 3 },
      relations: ['team', 'pilot'],
    });

    expect(result).toEqual(car);
  });

  it('should throw NotFoundException when car not found', async () => {
    carRepo.findOne.mockResolvedValue(null);

    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });
  it('should update a car', async () => {
    const car = { id: 5, name: 'Old' };
    carRepo.findOne.mockResolvedValue(car);
    carRepo.save.mockResolvedValue({ id: 5, name: 'New' });

    const dto = { name: 'New' };

    const result = await service.update(5, dto);

    expect(result).toEqual({ id: 5, name: 'New' });
  });
  it('should remove a car and unlink pilot', async () => {
    const car = { id: 7, pilot: { id: 22 } };

    carRepo.findOne.mockResolvedValue(car);

    const result = await service.remove(7);

    expect(pilotRepo.update).toHaveBeenCalledWith(22, { car: null });
    expect(carRepo.delete).toHaveBeenCalledWith(7);
    expect(result).toEqual({ message: 'Car deleted successfully' });
  });

  it('should remove a car without pilot', async () => {
    const car = { id: 7, pilot: null };

    carRepo.findOne.mockResolvedValue(car);

    await service.remove(7);

    expect(pilotRepo.update).not.toHaveBeenCalled();
    expect(carRepo.delete).toHaveBeenCalledWith(7);
  });

  it('should throw NotFoundException when removing missing car', async () => {
    carRepo.findOne.mockResolvedValue(null);

    await expect(service.remove(999)).rejects.toThrow(NotFoundException);
  });
});
