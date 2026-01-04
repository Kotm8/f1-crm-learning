import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Team } from 'src/modules/teams/entities/team.entity';
import { Pilot } from 'src/modules/pilots/entities/pilot.entity';
import { Car } from './entities/car.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CarsService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>,

    @InjectRepository(Pilot)
    private readonly pilotRepository: Repository<Pilot>,

    @InjectRepository(Car)
    private readonly carRepository: Repository<Car>,
  ) { }

  async create(createCarDto: CreateCarDto) {
    const car = await this.carRepository.save({
      name: createCarDto.name,
      code: createCarDto.code,
      year: createCarDto.year,
      team: { id: createCarDto.teamId }
    });

    await this.pilotRepository.update(createCarDto.pilotId, {
      car: car,
    });

    return car;
  }

  async findAll(teamId?: number): Promise<Car[]> {
    const where = teamId ? { team: { id: teamId } } : {};
    return await this.carRepository.find({
      where,
      relations: ['team', 'pilot'],
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Car> {
    const car = await this.carRepository.findOne({
      where: { id },
      relations: ['team', 'pilot'],
    });

    if (!car) {
      throw new NotFoundException(`Car with ID ${id} not found`);
    }

    return car;
  }

  async update(id: number, updateCarDto: UpdateCarDto) {
    const car = await this.findOne(id);

    Object.assign(car, updateCarDto);

    return this.carRepository.save(car);
  }

  async remove(id: number) {
    const car = await this.carRepository.findOne({
      where: { id },
      relations: ['pilot'],
    });

    if (!car) throw new NotFoundException('Car not found');

    if (car.pilot) {
      await this.pilotRepository.update(car.pilot.id, {
        car: null,
      });
    }

    await this.carRepository.delete(id);

    return { message: 'Car deleted successfully' };
  }
}
