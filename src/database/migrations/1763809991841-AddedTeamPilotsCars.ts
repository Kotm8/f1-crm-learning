import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedTeamPilotsCars1763809991841 implements MigrationInterface {
    name = 'AddedTeamPilotsCars1763809991841'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "team" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "country" character varying NOT NULL, "logoUrl" character varying, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_cf461f5b40cf1a2b8876011e1e1" UNIQUE ("name"), CONSTRAINT "PK_f57d8293406df4af348402e4b74" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "car" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "code" character varying NOT NULL, "year" integer NOT NULL, "teamId" integer, CONSTRAINT "PK_55bbdeb14e0b1d7ab417d11ee6d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "pilot" ("id" SERIAL NOT NULL, "firstName" character varying NOT NULL, "lastName" character varying NOT NULL, "country" character varying NOT NULL, "raceNumber" integer NOT NULL, "logoUrl" character varying, "year" integer NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "teamId" integer, "carId" integer, CONSTRAINT "REL_22d3df7617807651c038ab3ef5" UNIQUE ("carId"), CONSTRAINT "PK_921e16d425d1f58dcec5fe90bba" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "car" ADD CONSTRAINT "FK_848edf6915784246d3a20d20a50" FOREIGN KEY ("teamId") REFERENCES "team"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "pilot" ADD CONSTRAINT "FK_b38b6d073c3448b49e46d9e27f7" FOREIGN KEY ("teamId") REFERENCES "team"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "pilot" ADD CONSTRAINT "FK_22d3df7617807651c038ab3ef5e" FOREIGN KEY ("carId") REFERENCES "car"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "pilot" DROP CONSTRAINT "FK_22d3df7617807651c038ab3ef5e"`);
        await queryRunner.query(`ALTER TABLE "pilot" DROP CONSTRAINT "FK_b38b6d073c3448b49e46d9e27f7"`);
        await queryRunner.query(`ALTER TABLE "car" DROP CONSTRAINT "FK_848edf6915784246d3a20d20a50"`);
        await queryRunner.query(`DROP TABLE "pilot"`);
        await queryRunner.query(`DROP TABLE "car"`);
        await queryRunner.query(`DROP TABLE "team"`);
    }

}
