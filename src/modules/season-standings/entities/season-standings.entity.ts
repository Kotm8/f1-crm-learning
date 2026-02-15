import { Entity, PrimaryGeneratedColumn, ManyToOne, Column } from 'typeorm';
import { Season } from '../../seasons/entities/season.entity';
import { Pilot } from '../../pilots/entities/pilot.entity';

@Entity()
export class SeasonStanding {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Season)
  season: Season;

  @Column()
  seasonId: number;

  @ManyToOne(() => Pilot)
  pilot: Pilot;

  @Column()
  pilotId: number;

  @Column({ default: 0 })
  points: number;
}