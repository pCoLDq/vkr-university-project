import { MigrationInterface, QueryRunner } from 'typeorm';

export class Init1713022497293 implements MigrationInterface {
    name = 'Init1713022497293';

    public async up(queryRunner: QueryRunner): Promise<void> {
      await queryRunner.query('CREATE TABLE `refresh_tokens` (`id` int NOT NULL AUTO_INCREMENT, `created_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updated_at` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `token` varchar(255) NOT NULL, `user_id` int NOT NULL, UNIQUE INDEX `IDX_4542dd2f38a61354a040ba9fd5` (`token`), PRIMARY KEY (`id`)) ENGINE=InnoDB');
      await queryRunner.query('CREATE TABLE `users` (`id` int NOT NULL AUTO_INCREMENT, `created_at` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), `updated_at` datetime(6) NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), `first_name` varchar(255) NOT NULL, `last_name` varchar(255) NOT NULL, `email` varchar(255) NOT NULL, `password` varchar(255) NOT NULL, `phone_number` varchar(255) NULL, `gender` enum (\'Male\', \'Female\') NULL, `birth_date` datetime NULL, `country` varchar(255) NULL, `city` varchar(255) NULL, `address_line` varchar(255) NULL, `postal_code` varchar(255) NULL, `state` varchar(255) NULL, UNIQUE INDEX `IDX_97672ac88f789774dd47f7c8be` (`email`), UNIQUE INDEX `IDX_17d1817f241f10a3dbafb169fd` (`phone_number`), PRIMARY KEY (`id`)) ENGINE=InnoDB');
      await queryRunner.query('ALTER TABLE `refresh_tokens` ADD CONSTRAINT `FK_3ddc983c5f7bcf132fd8732c3f4` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE NO ACTION');
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
      await queryRunner.query('ALTER TABLE `refresh_tokens` DROP FOREIGN KEY `FK_3ddc983c5f7bcf132fd8732c3f4`');
      await queryRunner.query('DROP INDEX `IDX_17d1817f241f10a3dbafb169fd` ON `users`');
      await queryRunner.query('DROP INDEX `IDX_97672ac88f789774dd47f7c8be` ON `users`');
      await queryRunner.query('DROP TABLE `users`');
      await queryRunner.query('DROP INDEX `IDX_4542dd2f38a61354a040ba9fd5` ON `refresh_tokens`');
      await queryRunner.query('DROP TABLE `refresh_tokens`');
    }

}
