
-- ==============================
-- DATABASE STRUCTURE FOR PAYROLL & HR SYSTEM
-- MySQL compatible
-- ==============================

-- Tabel utama pegawai
CREATE TABLE IF NOT EXISTS employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150),
    nik_ktp VARCHAR(50),
    gender ENUM('M', 'F'),
    birth_date DATE,
    religion VARCHAR(50),
    marital_status ENUM('SINGLE', 'MARRIED', 'DIVORCED', 'WIDOW'),
    email VARCHAR(100),
    phone_number VARCHAR(20),
    emergency_contact_name VARCHAR(100),
    emergency_contact_phone VARCHAR(20),
    number_of_children INT,
    number_of_siblings INT,
    highest_education VARCHAR(100),
    photo_url TEXT
);

-- Tabel referensi
CREATE TABLE IF NOT EXISTS holidays (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date DATE NOT NULL,
    description VARCHAR(255),
    type ENUM('NATIONAL', 'COMPANY') DEFAULT 'NATIONAL'
);

-- Tabel shift
CREATE TABLE IF NOT EXISTS shifts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    start_time TIME,
    end_time TIME,
    description TEXT
);

-- Tabel lokasi geolocation (untuk mobile attendance)
CREATE TABLE IF NOT EXISTS geo_locations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    radius_in_meters INT
);

-- Tabel alamat historis
CREATE TABLE IF NOT EXISTS employee_addresses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    type ENUM('KTP', 'ASAL', 'DOMISILI') NOT NULL,
    address TEXT,
    city VARCHAR(100),
    province VARCHAR(100),
    postal_code VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- Tabel jabatan historis
CREATE TABLE IF NOT EXISTS employee_positions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    position VARCHAR(100),
    department VARCHAR(100),
    start_date DATE,
    end_date DATE,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- Tabel salary historis
CREATE TABLE IF NOT EXISTS employee_salaries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    base_salary DECIMAL(12,2),
    start_date DATE,
    end_date DATE,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- ===============================================
-- REVISED & ADDITIONAL TABLES FOR FAMILY AND PPH21
-- ===============================================

-- Tabel payroll dan slip gaji
CREATE TABLE IF NOT EXISTS payrolls (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    month YEAR,
    month_period TINYINT,
    basic_salary DECIMAL(12,2),
    bonus DECIMAL(12,2),
    deduction DECIMAL(12,2),
    net_salary DECIMAL(12,2),
    bank_account_number VARCHAR(100),
    bank_name VARCHAR(100),
    sent_to_bank BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- Tabel keluarga (relasi: anak, istri, suami, ayah, ibu, saudara, dll)
CREATE TABLE IF NOT EXISTS employee_family_members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    full_name VARCHAR(150),
    relationship ENUM('SUAMI', 'ISTRI', 'ANAK', 'AYAH', 'IBU', 'SAUDARA'),
    gender ENUM('M', 'F'),
    birth_date DATE,
    education_level VARCHAR(100),
    occupation VARCHAR(100),
    is_dependent BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- Tabel referensi tarif dan lapisan PPh21
CREATE TABLE IF NOT EXISTS tax_brackets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lower_limit DECIMAL(12,2),
    upper_limit DECIMAL(12,2),
    tax_rate DECIMAL(5,2) -- dalam persen, misal 5.00 = 5%
);

-- Tabel penghasilan kena pajak (PKP) per karyawan per bulan
CREATE TABLE IF NOT EXISTS employee_tax_calculations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    payroll_id INT,
    taxable_income DECIMAL(12,2),
    calculated_tax DECIMAL(12,2),
    tax_paid DECIMAL(12,2),
    ptkp_status VARCHAR(10), -- contoh: TK/0, K/1, K/2, dll
    FOREIGN KEY (payroll_id) REFERENCES payrolls(id)
);

-- Tabel skill dan sertifikasi
CREATE TABLE IF NOT EXISTS employee_skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    skill_name VARCHAR(100),
    skill_type ENUM('HARD', 'SOFT'),
    level ENUM('BEGINNER', 'INTERMEDIATE', 'ADVANCED'),
    description TEXT,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);

CREATE TABLE IF NOT EXISTS employee_certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    certification_name VARCHAR(255),
    institution VARCHAR(100),
    certification_date DATE,
    expiry_date DATE,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- Tabel attendance (mobile & device)
CREATE TABLE IF NOT EXISTS attendance_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    shift_id INT,
    check_type ENUM('IN', 'OUT'),
    method ENUM('MOBILE', 'DEVICE'),
    log_time DATETIME,
    geo_location_id INT,
    device_id VARCHAR(100),
    FOREIGN KEY (employee_id) REFERENCES employees(id),
    FOREIGN KEY (shift_id) REFERENCES shifts(id),
    FOREIGN KEY (geo_location_id) REFERENCES geo_locations(id)
);

-- Tabel KPI
CREATE TABLE IF NOT EXISTS kpi_aspects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    description TEXT
);

CREATE TABLE IF NOT EXISTS employee_kpi_scores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    aspect_id INT,
    score DECIMAL(5,2),
    assessment_date DATE,
    FOREIGN KEY (employee_id) REFERENCES employees(id),
    FOREIGN KEY (aspect_id) REFERENCES kpi_aspects(id)
);

-- ====================================================
-- TABLE STRUCTURE REVISIONS FOR PAYROLL PROCESS
-- ====================================================

-- Table: employee_payroll_policy
-- Menyimpan informasi apakah karyawan digaji mingguan atau bulanan
CREATE TABLE IF NOT EXISTS employee_payroll_policy (
    employee_id INT NOT NULL,
    payroll_cycle ENUM('weekly', 'monthly') NOT NULL DEFAULT 'monthly',
    PRIMARY KEY (employee_id),
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- Table: payroll_deductions
-- Mencatat potongan payroll berdasarkan absensi
CREATE TABLE IF NOT EXISTS payroll_deductions (
    deduction_id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    date DATE NOT NULL,
    reason VARCHAR(50) NOT NULL,
    amount DECIMAL(12,2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- Table: employee_warnings
-- Menyimpan histori surat peringatan (SP1, SP2, SP3)
CREATE TABLE IF NOT EXISTS employee_warnings (
    warning_id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    sp_level ENUM('SP1', 'SP2', 'SP3') NOT NULL,
    issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- =========================================
-- MODIFIED STRUCTURE: Organization & Roles
-- =========================================

-- TABLE: org_structures
-- Tujuan: Menyimpan struktur organisasi dengan konsep parent-child yang merepresentasikan unit/departemen
DROP TABLE IF EXISTS org_structures;
CREATE TABLE IF NOT EXISTS org_structures (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    parent_id INT DEFAULT NULL,
    level INT DEFAULT 0, -- level organisasi (0 = puncak)
    FOREIGN KEY (parent_id) REFERENCES org_structures(id)
);

-- TABLE: employee_positions (MODIFIKASI)
-- Tujuan: Menambahkan relasi ke org_structures agar posisi dikaitkan dengan unit/departemen
DROP TABLE IF EXISTS employee_positions;
CREATE TABLE IF NOT EXISTS employee_positions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    position VARCHAR(100),
    department VARCHAR(100),
    org_structure_id INT, -- relasi baru ke struktur organisasi
    start_date DATE,
    end_date DATE,
    FOREIGN KEY (employee_id) REFERENCES employees(id),
    FOREIGN KEY (org_structure_id) REFERENCES org_structures(id)
);

-- TABLE: job_descriptions (MODIFIKASI)
-- Tujuan: Menambahkan relasi ke employee agar jobdesk bisa dikaitkan langsung ke pegawai tertentu jika diperlukan
DROP TABLE IF EXISTS job_descriptions;
CREATE TABLE IF NOT EXISTS job_descriptions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT DEFAULT NULL, -- relasi tambahan (opsional)
    position_name VARCHAR(100),
    org_structure_id INT,
    description TEXT,
    FOREIGN KEY (org_structure_id) REFERENCES org_structures(id),
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);



-- Recruitment process
CREATE TABLE IF NOT EXISTS recruitments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150),
    position_applied VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20),
    status ENUM('APPLIED', 'TEST', 'INTERVIEW', 'OFFERED', 'HIRED', 'REJECTED') DEFAULT 'APPLIED',
    applied_date DATE
);

CREATE TABLE IF NOT EXISTS recruitment_events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    recruitment_id INT,
    event_type ENUM('TEST', 'INTERVIEW', 'NEGOTIATION'),
    event_date DATETIME,
    note TEXT,
    FOREIGN KEY (recruitment_id) REFERENCES recruitments(id)
);


-- ==========================================
-- IMPROVEMENT ON HR & PAYROLL TABLE STRUCTURE
-- Based on clarified business logic and uploaded structures
-- ==========================================

-- 1. Tambah tabel untuk shift assignment harian (per employee & tanggal)
CREATE TABLE IF NOT EXISTS employee_shift_assignments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    shift_id INT NOT NULL,
    work_date DATE NOT NULL,
    notes TEXT,
    FOREIGN KEY (employee_id) REFERENCES employees(id),
    FOREIGN KEY (shift_id) REFERENCES shifts(id)
);

-- 2. Revisi tabel employee: tambahkan kolom default shift (jika tidak berubah-ubah)
ALTER TABLE employees
ADD COLUMN default_shift_id INT DEFAULT NULL,
ADD FOREIGN KEY (default_shift_id) REFERENCES shifts(id);

-- 3. Revisi attendance_logs: tambahkan kolom status harian (deteksi SAH/TIDAK SAH atau TERLAMBAT)
ALTER TABLE attendance_logs
ADD COLUMN status ENUM('PRESENT', 'LATE', 'SICK', 'LEAVE', 'UIN', 'ALPHA', 'NO_FINGER') DEFAULT 'PRESENT',
ADD COLUMN remarks TEXT;

-- 4. Tabel untuk hasil evaluasi absensi harian (untuk laporan harian/rekap)
CREATE TABLE IF NOT EXISTS daily_attendance_summary (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    work_date DATE NOT NULL,
    shift_id INT,
    attendance_status ENUM('ONTIME', 'LATE', 'ABSENT', 'LEAVE', 'SICK', 'NO_FINGER', 'ALPHA'),
    late_duration_minutes INT DEFAULT 0,
    deduction_amount DECIMAL(12,2) DEFAULT 0,
    notes TEXT,
    FOREIGN KEY (employee_id) REFERENCES employees(id),
    FOREIGN KEY (shift_id) REFERENCES shifts(id)
);


-- ===============================
-- TABEL LEMBUR DAN APPROVAL
-- ===============================

-- Tabel request lembur
CREATE TABLE IF NOT EXISTS overtime_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    request_date DATE NOT NULL,
    overtime_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    reason TEXT,
    status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id)
);

-- Tabel approval bertingkat untuk lembur
CREATE TABLE IF NOT EXISTS overtime_approvals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    overtime_request_id INT NOT NULL,
    approver_id INT NOT NULL,
    approval_level ENUM('SUPERVISOR', 'HR', 'PM', 'GM'),
    approval_status ENUM('PENDING', 'APPROVED', 'REJECTED') DEFAULT 'PENDING',
    notes TEXT,
    approved_at TIMESTAMP NULL,
    FOREIGN KEY (overtime_request_id) REFERENCES overtime_requests(id),
    FOREIGN KEY (approver_id) REFERENCES employees(id)
);
