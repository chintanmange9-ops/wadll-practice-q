CREATE DATABASE IF NOT EXISTS hospital_db;
USE hospital_db;
DROP TABLE IF EXISTS appointments,patients,doctors;
CREATE TABLE patients(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL,phone VARCHAR(10) NOT NULL);
CREATE TABLE doctors(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL,specialization VARCHAR(100) NOT NULL);
CREATE TABLE appointments(id INT AUTO_INCREMENT PRIMARY KEY,patient_id INT NOT NULL,doctor_id INT NOT NULL,appointment_date DATE NOT NULL,FOREIGN KEY(patient_id) REFERENCES patients(id) ON DELETE CASCADE,FOREIGN KEY(doctor_id) REFERENCES doctors(id) ON DELETE CASCADE);
INSERT INTO patients(name,phone) VALUES('Rahul Mehta','9876543210'),('Sneha Joshi','9812345678');
INSERT INTO doctors(name,specialization) VALUES('Dr. Patel','Cardiology'),('Dr. Sharma','Dermatology');
INSERT INTO appointments(patient_id,doctor_id,appointment_date) VALUES(1,1,'2026-12-07');
