import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

export enum TrackType {
    RACE = 'Race circuit',
    STREET = 'Street circuit',
}

@Entity()
export class Track {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    name: string;

    @Column()
    type: string;

    @Column()
    country: string;

    @Column()
    yearAdded: number;

    @Column()
    lengthKm: number;

    @Column()
    trackPictureUrl: string

    @Column()
    turns: number;
}
