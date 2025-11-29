import { Car } from '../../cars/entities/car.entity';
import { Pilot } from '../../pilots/entities/pilot.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';

@Entity()
export class Team {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    name: string;

    @Column()
    country: string;

    @Column({ nullable: true })
    logoUrl?: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @OneToMany(() => Car, car => car.team)
    cars: Car[];

    @OneToMany(() => Pilot, pilot => pilot.team)
    pilots: Pilot[];
}
