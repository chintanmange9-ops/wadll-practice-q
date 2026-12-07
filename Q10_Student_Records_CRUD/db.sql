CREATE DATABASE IF NOT EXISTS student_db;
USE student_db;
DROP TABLE IF EXISTS students;
CREATE TABLE students(student_id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL,email VARCHAR(100) NOT NULL,course VARCHAR(50) NOT NULL,contact VARCHAR(10) NOT NULL);
INSERT INTO students(name,email,course,contact) VALUES('Riya Shah','riya@example.com','BCA','9876543210'),('Amit Patel','amit@example.com','B.Tech','9123456780');
