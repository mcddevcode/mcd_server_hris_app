/*
  Warnings:

  - You are about to drop the `employee_payroll_policy` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterTable
ALTER TABLE `employees` ADD COLUMN `payroll_cycle` ENUM('weekly', 'monthly', 'hourly', 'biweekly') NOT NULL DEFAULT 'monthly';

-- DropTable
DROP TABLE `employee_payroll_policy`;
