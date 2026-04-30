-- CreateTable
CREATE TABLE `users` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(100) NOT NULL,
    `password` VARCHAR(255) NOT NULL,
    `full_name` VARCHAR(150) NOT NULL,
    `role` ENUM('ADMIN', 'HR', 'USER') NOT NULL DEFAULT 'USER',
    `is_active` BOOLEAN NOT NULL DEFAULT true,
    `created_at` TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP(0),
    `updated_at` TIMESTAMP(0) NOT NULL,
    `employee_id` INTEGER NULL,
    `token` TEXT NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `offices` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL,
    `latitude` DECIMAL(10, 8) NOT NULL,
    `longitude` DECIMAL(11, 8) NOT NULL,
    `radius_m` INTEGER NOT NULL,

    UNIQUE INDEX `offices_name_key`(`name`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_offices` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NOT NULL,
    `office_id` INTEGER NOT NULL,

    INDEX `employee_id`(`employee_id`),
    INDEX `office_id`(`office_id`),
    UNIQUE INDEX `employee_offices_employee_id_office_id_key`(`employee_id`, `office_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employees` (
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
    `default_shift_id` INTEGER NULL,

    INDEX `default_shift_id`(`default_shift_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `event_logs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NULL,
    `name` VARCHAR(191) NULL,
    `description` TEXT NULL,
    `reason` TEXT NULL,
    `latitude_in` DECIMAL(10, 8) NULL,
    `longitude_in` DECIMAL(11, 8) NULL,
    `latitude_out` DECIMAL(10, 8) NULL,
    `longitude_out` DECIMAL(11, 8) NULL,
    `start_time` DATETIME(0) NULL,
    `end_time` DATETIME(0) NULL,
    `eviden_in` VARCHAR(200) NULL,
    `eviden_out` VARCHAR(200) NULL,
    `status` ENUM('NOT_YET', 'WAITING', 'APPROVED', 'REJECT') NULL DEFAULT 'NOT_YET',

    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `shifts` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NULL,
    `start_time` TIME(0) NULL,
    `end_time` TIME(0) NULL,
    `description` TEXT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `attendance_logs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NULL,
    `shift_id` INTEGER NULL,
    `office_id_in` INTEGER NULL,
    `office_id_out` INTEGER NULL,
    `method_in` ENUM('MOBILE', 'DEVICE') NULL DEFAULT 'MOBILE',
    `method_out` ENUM('MOBILE', 'DEVICE') NULL,
    `log_time_in` DATETIME(0) NULL,
    `log_time_out` DATETIME(0) NULL,
    `geo_location_in_id` INTEGER NULL,
    `geo_location_out_id` INTEGER NULL,
    `eviden_in` VARCHAR(200) NULL,
    `eviden_out` VARCHAR(200) NULL,
    `status_in` ENUM('PRESENT', 'LATE', 'SICK', 'LEAVE', 'UIN', 'ALPHA', 'NO_FINGER', 'OVERTIME', 'ON_TIME_OUT') NULL DEFAULT 'PRESENT',
    `status_out` ENUM('PRESENT', 'LATE', 'SICK', 'LEAVE', 'UIN', 'ALPHA', 'NO_FINGER', 'OVERTIME', 'ON_TIME_OUT') NULL,
    `remarks` TEXT NULL,

    UNIQUE INDEX `attendance_logs_geo_location_in_id_key`(`geo_location_in_id`),
    UNIQUE INDEX `attendance_logs_geo_location_out_id_key`(`geo_location_out_id`),
    INDEX `office_id_in`(`office_id_in`),
    INDEX `office_id_out`(`office_id_out`),
    INDEX `geo_location_in_id`(`geo_location_in_id`),
    INDEX `geo_location_out_id`(`geo_location_out_id`),
    INDEX `employee_id`(`employee_id`),
    INDEX `shift_id`(`shift_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_addresses` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NULL,
    `type` ENUM('KTP', 'ASAL', 'DOMISILI') NOT NULL,
    `address` TEXT NULL,
    `city` VARCHAR(100) NULL,
    `province` VARCHAR(100) NULL,
    `postal_code` VARCHAR(10) NULL,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_certifications` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NULL,
    `certification_name` VARCHAR(255) NULL,
    `institution` VARCHAR(100) NULL,
    `certification_date` DATE NULL,
    `expiry_date` DATE NULL,

    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_family_members` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NULL,
    `full_name` VARCHAR(150) NULL,
    `relationship` ENUM('SUAMI', 'ISTRI', 'ANAK', 'AYAH', 'IBU', 'SAUDARA') NULL,
    `gender` ENUM('M', 'F') NULL,
    `birth_date` DATE NULL,
    `education_level` VARCHAR(100) NULL,
    `occupation` VARCHAR(100) NULL,
    `is_dependent` BOOLEAN NULL DEFAULT false,

    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_kpi_scores` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NULL,
    `aspect_id` INTEGER NULL,
    `score` DECIMAL(5, 2) NULL,
    `assessment_date` DATE NULL,

    INDEX `aspect_id`(`aspect_id`),
    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_payroll_policy` (
    `employee_id` INTEGER NOT NULL,
    `payroll_cycle` ENUM('weekly', 'monthly') NOT NULL DEFAULT 'monthly',

    PRIMARY KEY (`employee_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_positions` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NULL,
    `position` VARCHAR(100) NULL,
    `department` VARCHAR(100) NULL,
    `org_structure_id` INTEGER NULL,
    `start_date` DATE NULL,
    `end_date` DATE NULL,

    INDEX `employee_id`(`employee_id`),
    INDEX `org_structure_id`(`org_structure_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_salaries` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NULL,
    `base_salary` DECIMAL(12, 2) NULL,
    `start_date` DATE NULL,
    `end_date` DATE NULL,

    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_shift_assignments` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NOT NULL,
    `shift_id` INTEGER NOT NULL,
    `work_date` DATE NOT NULL,
    `notes` TEXT NULL,

    INDEX `employee_id`(`employee_id`),
    INDEX `shift_id`(`shift_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_skills` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NULL,
    `skill_name` VARCHAR(100) NULL,
    `skill_type` ENUM('HARD', 'SOFT') NULL,
    `level` ENUM('BEGINNER', 'INTERMEDIATE', 'ADVANCED') NULL,
    `description` TEXT NULL,

    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_tax_calculations` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `payroll_id` INTEGER NULL,
    `taxable_income` DECIMAL(12, 2) NULL,
    `calculated_tax` DECIMAL(12, 2) NULL,
    `tax_paid` DECIMAL(12, 2) NULL,
    `ptkp_status` VARCHAR(10) NULL,

    INDEX `payroll_id`(`payroll_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `employee_warnings` (
    `warning_id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NOT NULL,
    `period_start` DATE NOT NULL,
    `period_end` DATE NOT NULL,
    `sp_level` ENUM('SP1', 'SP2', 'SP3') NOT NULL,
    `issued_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`warning_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `geo_locations` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NULL,
    `latitude` DECIMAL(10, 8) NULL,
    `longitude` DECIMAL(11, 8) NULL,
    `radius_in_meters` INTEGER NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `holidays` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `date` DATE NOT NULL,
    `description` VARCHAR(255) NULL,
    `type` ENUM('NATIONAL', 'COMPANY') NULL DEFAULT 'NATIONAL',

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `job_descriptions` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NULL,
    `position_name` VARCHAR(100) NULL,
    `org_structure_id` INTEGER NULL,
    `description` TEXT NULL,

    INDEX `employee_id`(`employee_id`),
    INDEX `org_structure_id`(`org_structure_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `kpi_aspects` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NULL,
    `description` TEXT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `org_structures` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL,
    `parent_id` INTEGER NULL,
    `level` INTEGER NULL DEFAULT 0,

    INDEX `parent_id`(`parent_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `overtime_approvals` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `overtime_request_id` INTEGER NOT NULL,
    `approver_id` INTEGER NOT NULL,
    `approval_level` ENUM('SUPERVISOR', 'HR', 'PM', 'GM') NULL,
    `approval_status` ENUM('PENDING', 'APPROVED', 'REJECTED') NULL DEFAULT 'PENDING',
    `notes` TEXT NULL,
    `approved_at` TIMESTAMP(0) NULL,

    INDEX `approver_id`(`approver_id`),
    INDEX `overtime_request_id`(`overtime_request_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `overtime_requests` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NOT NULL,
    `request_date` DATE NOT NULL,
    `overtime_date` DATE NOT NULL,
    `start_time` TIME(0) NOT NULL,
    `end_time` TIME(0) NOT NULL,
    `reason` TEXT NULL,
    `status` ENUM('PENDING', 'APPROVED', 'REJECTED') NULL DEFAULT 'PENDING',
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `payroll_deductions` (
    `deduction_id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NOT NULL,
    `date` DATE NOT NULL,
    `reason` VARCHAR(50) NOT NULL,
    `amount` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`deduction_id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `payrolls` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `employee_id` INTEGER NULL,
    `month` YEAR NULL,
    `month_period` TINYINT NULL,
    `basic_salary` DECIMAL(12, 2) NULL,
    `bonus` DECIMAL(12, 2) NULL,
    `deduction` DECIMAL(12, 2) NULL,
    `net_salary` DECIMAL(12, 2) NULL,
    `bank_account_number` VARCHAR(100) NULL,
    `bank_name` VARCHAR(100) NULL,
    `sent_to_bank` BOOLEAN NULL DEFAULT false,
    `created_at` TIMESTAMP(0) NULL DEFAULT CURRENT_TIMESTAMP(0),

    INDEX `employee_id`(`employee_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `recruitment_events` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `recruitment_id` INTEGER NULL,
    `event_type` ENUM('TEST', 'INTERVIEW', 'NEGOTIATION') NULL,
    `event_date` DATETIME(0) NULL,
    `note` TEXT NULL,

    INDEX `recruitment_id`(`recruitment_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `recruitments` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `full_name` VARCHAR(150) NULL,
    `position_applied` VARCHAR(100) NULL,
    `email` VARCHAR(100) NULL,
    `phone` VARCHAR(20) NULL,
    `status` ENUM('APPLIED', 'TEST', 'INTERVIEW', 'OFFERED', 'HIRED', 'REJECTED') NULL DEFAULT 'APPLIED',
    `applied_date` DATE NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tax_brackets` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `lower_limit` DECIMAL(12, 2) NULL,
    `upper_limit` DECIMAL(12, 2) NULL,
    `tax_rate` DECIMAL(5, 2) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
