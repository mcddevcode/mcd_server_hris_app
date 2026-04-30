-- AlterTable
ALTER TABLE `employees_request` ADD COLUMN `user_id` INTEGER NULL;

-- CreateIndex
CREATE INDEX `user_id` ON `employees_request`(`user_id`);
