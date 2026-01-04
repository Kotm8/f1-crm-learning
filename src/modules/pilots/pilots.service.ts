import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePilotDto } from './dto/create-pilot.dto';
import { UpdatePilotDto } from './dto/update-pilot.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Team } from 'src/modules/teams/entities/team.entity';
import { Pilot } from './entities/pilot.entity';
import { Car } from 'src/modules/cars/entities/car.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PilotsService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>,

    @InjectRepository(Pilot)
    private readonly pilotRepository: Repository<Pilot>,

    @InjectRepository(Car)
    private readonly carRepository: Repository<Car>,
  ) { }

  async create(createPilotDto: CreatePilotDto) {
    const { teamId, ...pilotData } = createPilotDto;

    const team = await this.teamRepository.findOneBy({ id: teamId });
    if (!team) {
      throw new NotFoundException('Team not found');
    }

    const pilot = this.pilotRepository.create({
      ...pilotData,
      team,
      car: null
    });

    return await this.pilotRepository.save(pilot);
  }

  async updateProfile(id: number, profileUrl: string) {
    const pilot = await this.pilotRepository.findOneBy({ id });
    if (!pilot) {
      throw new NotFoundException('Pilot not found');
    }

    pilot.profileUrl = profileUrl;
    return this.pilotRepository.save(pilot);
  }

  async findAll(teamId?: number): Promise<Pilot[]> {
    const where = teamId ? { team: { id: teamId } } : {};
    return await this.pilotRepository.find({
      where,
      relations: ['team', 'car'],
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Pilot> {
    const pilot = await this.pilotRepository.findOne({
      where: { id },
      relations: ['team', 'car'],
    });

    if (!pilot) {
      throw new NotFoundException(`Pilot with ID ${id} not found`);
    }

    return pilot;
  }

  async update(id: number, updatePilotDto: UpdatePilotDto) {
    const pilot = await this.findOne(id);

    Object.assign(pilot, updatePilotDto);

    return this.pilotRepository.save(pilot);
  }

  async remove(id: number) {
    const pilot = await this.findOne(id);
    await this.pilotRepository.remove(pilot);
    return { message: `Pilot ${id} deleted` };
  }
}