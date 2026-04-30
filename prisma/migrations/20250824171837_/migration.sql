/*
  Warnings:

  - You are about to alter the column `status` on the `employees_request` table. The data in that column could be lost. The data in that column will be cast from `TinyInt` to `Enum(EnumId(3))`.

*/
-- AlterTable
ALTER TABLE `employees_request` ADD COLUMN `reason` VARCHAR(191) NULL,
    MODIFY `status` ENUM('WAITING', 'REJECTED', 'CONFIRM') NOT NULL;

-- CreateTable
CREATE TABLE `notif` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `user_id` INTEGER NOT NULL,
    `employee_request_id` INTEGER NOT NULL,
    `message` VARCHAR(191) NULL,
    `read` BOOLEAN NOT NULL,

    INDEX `employee_request_id`(`employee_request_id`),
    INDEX `user_id`(`user_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
