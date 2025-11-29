import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Team } from './entities/team.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TeamsService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>,
  ) { }

  async create(createTeamDto: CreateTeamDto): Promise<Team> {
    const { name } = createTeamDto;

    const exists = await this.teamRepository.findOne({ where: { name } });
    if (exists) {
      throw new BadRequestException(`Team '${name}' already exists`);
    }

    const team = this.teamRepository.create(createTeamDto);
    return await this.teamRepository.save(team);
  }

  async updateLogo(id: number, logoUrl: string) {
    const team = await this.teamRepository.findOneBy({ id });
    if (!team) {
      throw new NotFoundException('Team not found');
    }

    team.logoUrl = logoUrl;
    return this.teamRepository.save(team);
  }

  async findAll(): Promise<Team[]> {
    return await this.teamRepository.find({
      relations: ['cars', 'pilots'],
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Team> {
    const team = await this.teamRepository.findOne({
      where: { id },
      relations: ['cars', 'pilots'],
    });

    if (!team) {
      throw new NotFoundException(`Team with ID ${id} not found`);
    }

    return team;
  }

  async update(id: number, updateTeamDto: UpdateTeamDto) {
    const team = await this.findOne(id);

    Object.assign(team, updateTeamDto);

    return this.teamRepository.save(team);
  }

  async remove(id: number) {
    const team = await this.findOne(id);
    await this.teamRepository.remove(team);
    return { message: `Team ${id} deleted` };
  }
}
