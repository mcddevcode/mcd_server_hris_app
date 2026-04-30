-- AlterTable
ALTER TABLE `employees_request` MODIFY `request_date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `notification` ADD COLUMN `request_date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);
