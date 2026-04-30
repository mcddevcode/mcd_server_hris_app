/*
  Warnings:

  - You are about to drop the column `read` on the `notification` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `notification` DROP COLUMN `read`,
    ADD COLUMN `is_read` BOOLEAN NOT NULL DEFAULT false;
