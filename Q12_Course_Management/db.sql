CREATE DATABASE IF NOT EXISTS course_db;
USE course_db;
DROP TABLE IF EXISTS enrollments,courses,instructors;
CREATE TABLE instructors(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL,email VARCHAR(100) NOT NULL);
CREATE TABLE courses(id INT AUTO_INCREMENT PRIMARY KEY,title VARCHAR(100) NOT NULL,instructor_id INT NOT NULL,FOREIGN KEY(instructor_id) REFERENCES instructors(id) ON DELETE CASCADE);
CREATE TABLE enrollments(id INT AUTO_INCREMENT PRIMARY KEY,student_name VARCHAR(100) NOT NULL,course_id INT NOT NULL,FOREIGN KEY(course_id) REFERENCES courses(id) ON DELETE CASCADE);
INSERT INTO instructors(name,email) VALUES('Ravi Kumar','ravi@example.com'),('Meera Nair','meera@example.com');
INSERT INTO courses(title,instructor_id) VALUES('Web Development',1),('Database Systems',2);
INSERT INTO enrollments(student_name,course_id) VALUES('Aarav Shah',1);
