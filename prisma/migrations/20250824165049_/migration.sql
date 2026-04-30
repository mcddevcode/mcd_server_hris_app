/*
  Warnings:

  - Made the column `user_id` on table `employees_request` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `employees_request` MODIFY `user_id` INTEGER NOT NULL;
