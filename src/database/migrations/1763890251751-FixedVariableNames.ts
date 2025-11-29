import { MigrationInterface, QueryRunner } from "typeorm";

export class FixedVariableNames1763890251751 implements MigrationInterface {
    name = 'FixedVariableNames1763890251751'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "pilot" RENAME COLUMN "logoUrl" TO "profileUrl"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "pilot" RENAME COLUMN "profileUrl" TO "logoUrl"`);
    }

}
