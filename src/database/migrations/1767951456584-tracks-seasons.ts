import { MigrationInterface, QueryRunner } from "typeorm";

export class TracksSeasons1767951456584 implements MigrationInterface {
    name = 'TracksSeasons1767951456584'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "track" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "type" character varying NOT NULL, "country" character varying NOT NULL, "yearAdded" integer NOT NULL, "lengthKm" integer NOT NULL, "trackPictureUrl" character varying NOT NULL, "turns" integer NOT NULL, CONSTRAINT "UQ_022812e0449d885b2028037216f" UNIQUE ("name"), CONSTRAINT "PK_0631b9bcf521f8fab3a15f2c37e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "season" ("id" SERIAL NOT NULL, "year" integer NOT NULL, "name" character varying, CONSTRAINT "UQ_676a565d671bac5e2883a225aa3" UNIQUE ("year"), CONSTRAINT "PK_8ac0d081dbdb7ab02d166bcda9f" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "season"`);
        await queryRunner.query(`DROP TABLE "track"`);
    }

}
