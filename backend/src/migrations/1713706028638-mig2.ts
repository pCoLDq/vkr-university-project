import { MigrationInterface, QueryRunner } from "typeorm";

export class Mig21713706028638 implements MigrationInterface {
    name = 'Mig21713706028638'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`products\` DROP COLUMN \`isActive\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`address_line\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`birth_date\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`gender\``);
        await queryRunner.query(`ALTER TABLE \`users\` DROP COLUMN \`state\``);
        await queryRunner.query(`ALTER TABLE \`products\` ADD \`is_active\` tinyint NOT NULL DEFAULT 1`);
        await queryRunner.query(`ALTER TABLE \`products\` ADD \`stored_in\` varchar(255) NOT NULL DEFAULT 'Simferopol'`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`country\` \`country\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`city\` \`city\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`postal_code\` \`postal_code\` varchar(255) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`postal_code\` \`postal_code\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`city\` \`city\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`country\` \`country\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`products\` DROP COLUMN \`stored_in\``);
        await queryRunner.query(`ALTER TABLE \`products\` DROP COLUMN \`is_active\``);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`state\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`gender\` enum ('Male', 'Female', 'Non-Binary') NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`birth_date\` datetime NULL`);
        await queryRunner.query(`ALTER TABLE \`users\` ADD \`address_line\` varchar(255) NULL`);
        await queryRunner.query(`ALTER TABLE \`products\` ADD \`isActive\` tinyint NOT NULL DEFAULT '1'`);
    }

}
