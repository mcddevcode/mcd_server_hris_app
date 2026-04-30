/*
  Warnings:

  - Made the column `status` on table `employees_request` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `employees_request` MODIFY `status` BOOLEAN NOT NULL;
