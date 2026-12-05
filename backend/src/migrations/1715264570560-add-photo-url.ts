import { MigrationInterface, QueryRunner } from "typeorm";

export class AddPhotoUrl1715264570560 implements MigrationInterface {
    name = 'AddPhotoUrl1715264570560'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`products\` ADD \`photo_url\` varchar(255) NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`products\` DROP COLUMN \`photo_url\``);
    }

}
