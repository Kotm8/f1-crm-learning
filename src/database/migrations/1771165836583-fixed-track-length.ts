import { MigrationInterface, QueryRunner } from "typeorm";

export class FixedTrackLength1771165836583 implements MigrationInterface {
    name = 'FixedTrackLength1771165836583'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "track" DROP COLUMN "lengthKm"`);
        await queryRunner.query(`ALTER TABLE "track" ADD "lengthKm" numeric(5,3) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "track" DROP COLUMN "lengthKm"`);
        await queryRunner.query(`ALTER TABLE "track" ADD "lengthKm" integer NOT NULL`);
    }

}
