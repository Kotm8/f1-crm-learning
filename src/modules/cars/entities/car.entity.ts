import { Pilot } from '../../pilots/entities/pilot.entity';
import { Team } from '../../teams/entities/team.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToOne } from 'typeorm';

@Entity()
export class Car {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    code: string;

    @Column()
    year: number;

    @ManyToOne(() => Team, team => team.cars)
    team: Team;

    @OneToOne(() => Pilot, pilot => pilot.car)
    pilot: Pilot | null;

}
