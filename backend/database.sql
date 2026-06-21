
CREATE DATABASE portfolio_db;
USE portfolio_db;

CREATE TABLE projects(
 id INT AUTO_INCREMENT PRIMARY KEY,
 title VARCHAR(255),
 description TEXT
);

INSERT INTO projects(title,description)
VALUES
('Student Result Management System','Java Project'),
('Study Buddy','React + Spring Boot Project');
