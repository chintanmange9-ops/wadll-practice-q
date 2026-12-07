CREATE DATABASE IF NOT EXISTS event_db;
USE event_db;
DROP TABLE IF EXISTS participants,events,venues;
CREATE TABLE venues(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL,city VARCHAR(100) NOT NULL);
CREATE TABLE events(id INT AUTO_INCREMENT PRIMARY KEY,title VARCHAR(100) NOT NULL,venue_id INT NOT NULL,event_date DATE NOT NULL,FOREIGN KEY(venue_id) REFERENCES venues(id) ON DELETE CASCADE);
CREATE TABLE participants(id INT AUTO_INCREMENT PRIMARY KEY,name VARCHAR(100) NOT NULL,email VARCHAR(100) NOT NULL,event_id INT NOT NULL,FOREIGN KEY(event_id) REFERENCES events(id) ON DELETE CASCADE);
INSERT INTO venues(name,city) VALUES('Grand Hall','Mumbai'),('City Auditorium','Pune');
INSERT INTO events(title,venue_id,event_date) VALUES('Tech Fest',1,'2026-12-15'),('Music Night',2,'2026-12-20');
INSERT INTO participants(name,email,event_id) VALUES('Kiran Rao','kiran@example.com',1),('Priya Desai','priya@example.com',2);
