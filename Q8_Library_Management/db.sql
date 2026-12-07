CREATE DATABASE IF NOT EXISTS library_db;
USE library_db;
DROP TABLE IF EXISTS loans,members,books;
CREATE TABLE books(id INT AUTO_INCREMENT PRIMARY KEY,title VARCHAR(100) NOT NULL,author VARCHAR(100) NOT NULL);
CREATE TABLE members(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL,email VARCHAR(100) NOT NULL);
CREATE TABLE loans(id INT AUTO_INCREMENT PRIMARY KEY,book_id INT NOT NULL,member_id INT NOT NULL,issue_date DATE NOT NULL,return_date DATE,FOREIGN KEY(book_id) REFERENCES books(id) ON DELETE CASCADE,FOREIGN KEY(member_id) REFERENCES members(id) ON DELETE CASCADE);
INSERT INTO books(title,author) VALUES('Let Us C','Yashavant Kanetkar'),('Database System Concepts','Silberschatz');
INSERT INTO members(name,email) VALUES('Riya Shah','riya@example.com'),('Amit Patel','amit@example.com');
INSERT INTO loans(book_id,member_id,issue_date) VALUES(1,1,'2026-12-01');
