-- ======================================
-- Seed Data for School Management System
-- Version: V2
-- Description: Insert initial admin user and test data
-- ======================================

-- Insert admin user (password: Admin@123)
-- BCrypt hash for "Admin@123"
INSERT INTO users (email, password_hash, first_name, last_name, role, enabled, deleted, created_at, updated_at)
VALUES ('admin@school.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIl0yJZ7fi', 'System', 'Administrator', 'ADMIN', TRUE, FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert 2 teacher users
INSERT INTO users (email, password_hash, first_name, last_name, role, enabled, deleted, created_at, updated_at)
VALUES 
('john.smith@school.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIl0yJZ7fi', 'John', 'Smith', 'TEACHER', TRUE, FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('sarah.jones@school.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIl0yJZ7fi', 'Sarah', 'Jones', 'TEACHER', TRUE, FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert teacher profiles
INSERT INTO teachers (user_id, employee_no, subjects, bio, contact, deleted, created_at, updated_at)
SELECT id, 'T001', '["Mathematics", "Physics"]', 'Experienced Math and Physics teacher', '555-0101', FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM users WHERE email = 'john.smith@school.com';

INSERT INTO teachers (user_id, employee_no, subjects, bio, contact, deleted, created_at, updated_at)
SELECT id, 'T002', '["English", "History"]', 'Passionate about literature and history', '555-0102', FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM users WHERE email = 'sarah.jones@school.com';

-- Insert 2 classes
INSERT INTO classes (name, grade, section, academic_term, deleted, created_at, updated_at)
VALUES 
('Grade 10 - A', '10', 'A', '2024-25', FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Grade 10 - B', '10', 'B', '2024-25', FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert 5 student users
INSERT INTO users (email, password_hash, first_name, last_name, role, enabled, deleted, created_at, updated_at)
VALUES 
('alice.brown@student.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIl0yJZ7fi', 'Alice', 'Brown', 'STUDENT', TRUE, FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('bob.wilson@student.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIl0yJZ7fi', 'Bob', 'Wilson', 'STUDENT', TRUE, FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('charlie.davis@student.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIl0yJZ7fi', 'Charlie', 'Davis', 'STUDENT', TRUE, FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('diana.miller@student.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIl0yJZ7fi', 'Diana', 'Miller', 'STUDENT', TRUE, FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('evan.taylor@student.com', '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYIl0yJZ7fi', 'Evan', 'Taylor', 'STUDENT', TRUE, FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert student profiles (3 in class A, 2 in class B)
INSERT INTO students (user_id, admission_no, class_id, section, dob, parent_contact, deleted, created_at, updated_at)
SELECT u.id, 'A001', c.id, 'A', '2010-05-15', '555-1001', FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM users u, classes c
WHERE u.email = 'alice.brown@student.com' AND c.grade = '10' AND c.section = 'A';

INSERT INTO students (user_id, admission_no, class_id, section, dob, parent_contact, deleted, created_at, updated_at)
SELECT u.id, 'A002', c.id, 'A', '2010-07-22', '555-1002', FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM users u, classes c
WHERE u.email = 'bob.wilson@student.com' AND c.grade = '10' AND c.section = 'A';

INSERT INTO students (user_id, admission_no, class_id, section, dob, parent_contact, deleted, created_at, updated_at)
SELECT u.id, 'A003', c.id, 'A', '2010-03-10', '555-1003', FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM users u, classes c
WHERE u.email = 'charlie.davis@student.com' AND c.grade = '10' AND c.section = 'A';

INSERT INTO students (user_id, admission_no, class_id, section, dob, parent_contact, deleted, created_at, updated_at)
SELECT u.id, 'B001', c.id, 'B', '2010-09-18', '555-1004', FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM users u, classes c
WHERE u.email = 'diana.miller@student.com' AND c.grade = '10' AND c.section = 'B';

INSERT INTO students (user_id, admission_no, class_id, section, dob, parent_contact, deleted, created_at, updated_at)
SELECT u.id, 'B002', c.id, 'B', '2010-11-25', '555-1005', FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM users u, classes c
WHERE u.email = 'evan.taylor@student.com' AND c.grade = '10' AND c.section = 'B';

-- Assign teachers to classes
INSERT INTO teacher_class_assignment (teacher_id, class_id, assigned_at)
SELECT t.id, c.id, CURRENT_TIMESTAMP
FROM teachers t, classes c, users u
WHERE t.user_id = u.id AND u.email = 'john.smith@school.com' AND c.section = 'A';

INSERT INTO teacher_class_assignment (teacher_id, class_id, assigned_at)
SELECT t.id, c.id, CURRENT_TIMESTAMP
FROM teachers t, classes c, users u
WHERE t.user_id = u.id AND u.email = 'sarah.jones@school.com' AND c.section = 'B';

-- Insert sample assignment
INSERT INTO assignments (title, description, created_by, class_id, due_date, deleted, created_at, updated_at)
SELECT 'Math Homework - Chapter 5', 'Complete all exercises from chapter 5', t.id, c.id, CURRENT_TIMESTAMP + INTERVAL '7 days', FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM teachers t, classes c, users u
WHERE t.user_id = u.id AND u.email = 'john.smith@school.com' AND c.section = 'A'
LIMIT 1;

-- Insert sample notice
INSERT INTO notices (title, body, target_role, publish_date, created_by, deleted, created_at, updated_at)
SELECT 'Welcome to School Management System', 'This is a test notice for all users.', '["STUDENT", "TEACHER"]', CURRENT_TIMESTAMP, u.id, FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
FROM users u
WHERE u.email = 'admin@school.com';
