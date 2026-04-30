/*
  Warnings:

  - You are about to drop the `notif` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE `notif`;

-- CreateTable
CREATE TABLE `notification` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `user_id` INTEGER NOT NULL,
    `employees_request_id` INTEGER NULL,
    `message` VARCHAR(191) NULL,
    `read` BOOLEAN NOT NULL,

    UNIQUE INDEX `notification_employees_request_id_key`(`employees_request_id`),
    INDEX `employees_request_id`(`employees_request_id`),
    INDEX `user_id`(`user_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
