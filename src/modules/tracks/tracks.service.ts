import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTrackRequestDto } from './dto/create-track.request.dto';
import { UpdateTrackRequestDto } from './dto/update-track.request.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Track } from './entities/track.entity';
import { NotFoundError } from 'rxjs';

@Injectable()
export class TracksService {
  constructor(
    @InjectRepository(Track)
    private readonly trackRepository: Repository<Track>,
  ) { }

  async create(createTrackRequestDto: CreateTrackRequestDto): Promise<Track> {

    const exists = await this.trackRepository.findOne({ where: { name: createTrackRequestDto.name } });
    if (exists) {
      throw new BadRequestException(`Track '${createTrackRequestDto.name}' already exists`);
    }

    const track = this.trackRepository.create({
      name: createTrackRequestDto.name,
      type: createTrackRequestDto.type,
      country: createTrackRequestDto.country,
      yearAdded: createTrackRequestDto.yearAdded,
      lengthKm: createTrackRequestDto.lengthKm,
      turns: createTrackRequestDto.turns,
    });

    return await this.trackRepository.save(track);
  }
  
  async updateTrackPicture(id: number, trackPictureUrl: string) {
    const track = await this.trackRepository.findOneBy({ id });
    if (!track) {
      throw new NotFoundException('Track not found');
    }

    track.trackPictureUrl = trackPictureUrl;
    return this.trackRepository.save(track);
  }

  async findAll(): Promise<Track[]> {
    const tracks =  await this.trackRepository.find({
      order: { id: 'ASC' },
    });
    if (!tracks || tracks.length === 0) {
      throw new NotFoundException(`Tracks not found`);
    }
    return tracks;
  }

  async findOne(id: number): Promise<Track> {
    const track = await this.trackRepository.findOne({ where: { id } });

    if (!track) {
      throw new NotFoundException(`Team with ID ${id} not found`);
    }

    return track;
  }

  async update(id: number, updateTrackRequestDto: UpdateTrackRequestDto): Promise<Track> {
    const track = await this.findOne(id);

    Object.assign(track, updateTrackRequestDto);

    return this.trackRepository.save(track);
  }

  async remove(id: number) {
    const track = await this.findOne(id);
    await this.trackRepository.remove(track);
    return { message: `Track ${id} deleted` };
  }
}
