import { Car } from '../../cars/entities/car.entity';
import { Team } from '../../teams/entities/team.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToOne, JoinColumn } from 'typeorm';

@Entity()
export class Pilot {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column()
    country: string;

    @Column()
    raceNumber: number;

    @Column({ nullable: true })
    profileUrl?: string;

    @Column()
    year: number;

    @ManyToOne(() => Team, team => team.pilots)
    team: Team;

    @OneToOne(() => Car, car => car.pilot, { nullable: true })
    @JoinColumn()
    car: Car | null;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}
