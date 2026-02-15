import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateSeasonDto } from './dto/create-season.dto';
import { UpdateSeasonDto } from './dto/update-season.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Season } from './entities/season.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SeasonsService {
  constructor(
    @InjectRepository(Season)
    private readonly seasonRepository: Repository<Season>,
  ) { }

  async create(createSeasonDto: CreateSeasonDto) {
    const { name } = createSeasonDto;

    const exists = await this.seasonRepository.findOne({ where: { name } });
    if (exists) {
      throw new BadRequestException(`Season '${name}' already exists`);
    }

    return this.seasonRepository.save(createSeasonDto);
  }

  async findAll(): Promise<Season[]> {
    const seasons = await this.seasonRepository.find({
      order: { year: 'ASC' },
    });

    if (!seasons || seasons.length === 0) {
      throw new NotFoundException(`Seasons not found`);
    }

    return seasons;
  }

  async findOne(id: number): Promise<Season> {
    const season = await this.seasonRepository.findOne({ where: { id } });

    if (!season) {
      throw new NotFoundException(`Season with ID ${id} not found`);
    }

    return season;
  }

  async update(id: number, updateSeasonDto: UpdateSeasonDto): Promise<Season> {
    const season = await this.findOne(id);

    Object.assign(season, updateSeasonDto);

    return this.seasonRepository.save(season);
  }

  async remove(id: number) {
    const season = await this.findOne(id);

    await this.seasonRepository.remove(season);
    
    return { message: `Season ${id} deleted` };
  }
}
