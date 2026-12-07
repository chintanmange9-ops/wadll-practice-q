CREATE DATABASE IF NOT EXISTS college_db;
USE college_db;
DROP TABLE IF EXISTS students;
CREATE TABLE students(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL,email VARCHAR(100) NOT NULL,course VARCHAR(50) NOT NULL);
INSERT INTO students(name,email,course) VALUES('Riya Shah','riya@example.com','BCA'),('Amit Patel','amit@example.com','B.Tech');
