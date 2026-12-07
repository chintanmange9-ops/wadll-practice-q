CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;
DROP TABLE IF EXISTS employees;
CREATE TABLE employees(emp_id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL,department VARCHAR(50) NOT NULL,designation VARCHAR(50),salary DECIMAL(10,2) DEFAULT 0,email VARCHAR(100) NOT NULL);
INSERT INTO employees(name,department,designation,salary,email) VALUES('Riya Shah','IT','Software Developer',45000,'riya@example.com'),('Amit Patel','HR','HR Executive',32000,'amit@example.com'),('Neha Desai','IT','Team Leader',62000,'neha@example.com'),('Karan Mehta','Sales','Sales Manager',55000,'karan@example.com');
