import { MigrationInterface, QueryRunner } from "typeorm";

export class TransactionsAdded1771165347751 implements MigrationInterface {
    name = 'TransactionsAdded1771165347751'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "season_standing" ("id" SERIAL NOT NULL, "seasonId" integer NOT NULL, "pilotId" integer NOT NULL, "points" integer NOT NULL DEFAULT '0', CONSTRAINT "PK_640315f1bbf501786fac85fe7cf" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "season_standing" ADD CONSTRAINT "FK_eb3c04a155bfd90763239f40dac" FOREIGN KEY ("seasonId") REFERENCES "season"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "season_standing" ADD CONSTRAINT "FK_1682667279d5ad0acac5b5b48fb" FOREIGN KEY ("pilotId") REFERENCES "pilot"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "season_standing" DROP CONSTRAINT "FK_1682667279d5ad0acac5b5b48fb"`);
        await queryRunner.query(`ALTER TABLE "season_standing" DROP CONSTRAINT "FK_eb3c04a155bfd90763239f40dac"`);
        await queryRunner.query(`DROP TABLE "season_standing"`);
    }

}
