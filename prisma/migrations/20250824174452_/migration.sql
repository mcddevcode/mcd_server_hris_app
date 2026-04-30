-- AlterTable
ALTER TABLE `employees_request` ALTER COLUMN `request_date` DROP DEFAULT;

-- AlterTable
ALTER TABLE `notification` ALTER COLUMN `request_date` DROP DEFAULT;
