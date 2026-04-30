-- CreateTable
CREATE TABLE `employees_request` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `full_name` VARCHAR(150) NULL,
    `nik_ktp` VARCHAR(50) NULL,
    `gender` ENUM('M', 'F') NULL,
    `birth_date` DATE NULL,
    `religion` VARCHAR(50) NULL,
    `marital_status` ENUM('SINGLE', 'MARRIED', 'DIVORCED', 'WIDOW') NULL,
    `email` VARCHAR(100) NULL,
    `phone_number` VARCHAR(20) NULL,
    `emergency_contact_name` VARCHAR(100) NULL,
    `emergency_contact_phone` VARCHAR(20) NULL,
    `number_of_children` INTEGER NULL,
    `number_of_siblings` INTEGER NULL,
    `highest_education` VARCHAR(100) NULL,
    `photo_url` TEXT NULL,
    `request_date` DATE NOT NULL,
    `status` BOOLEAN NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
