-- ======================================================================
-- DB Schema for NeighbourNet Platform (Tool Rental & Worker Hiring)
-- ======================================================================

-- 1. Create Database
CREATE DATABASE IF NOT EXISTS neighbournet_db;
USE neighbournet_db;

-- 2. Drop existing tables if they exist (for clean re-runs)
DROP TABLE IF EXISTS Reviews;
DROP TABLE IF EXISTS Worker_Hirings;
DROP TABLE IF EXISTS Tool_Rentals;
DROP TABLE IF EXISTS Workers;
DROP TABLE IF EXISTS Tools;
DROP TABLE IF EXISTS Users;


-- ======================================================================
-- Table Definitions
-- ======================================================================

-- Users Table: Stores all platform users (admins, tool owners, renters, clients, workers)
CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone_number VARCHAR(20),
    address TEXT,
    profile_image_url VARCHAR(255),
    role ENUM('admin', 'user') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tools Table: Stores the listings for tools available for rent
CREATE TABLE Tools (
    tool_id INT AUTO_INCREMENT PRIMARY KEY,
    owner_id INT NOT NULL,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    condition_status ENUM('Excellent', 'Good', 'Fair', 'Poor') DEFAULT 'Good',
    daily_rate DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(255),
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES Users(user_id) ON DELETE CASCADE
);

-- Workers Table: Stores profiles for skill-based workers (linked to Users)
CREATE TABLE Workers (
    worker_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    profession VARCHAR(100) NOT NULL,
    experience_years INT NOT NULL,
    hourly_rate DECIMAL(10, 2) NOT NULL,
    bio TEXT,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE
);

-- Tool_Rentals Table: Manages the lifecycle of a tool booking/rental
CREATE TABLE Tool_Rentals (
    rental_id INT AUTO_INCREMENT PRIMARY KEY,
    tool_id INT NOT NULL,
    renter_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_cost DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'approved', 'active', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (tool_id) REFERENCES Tools(tool_id) ON DELETE CASCADE,
    FOREIGN KEY (renter_id) REFERENCES Users(user_id) ON DELETE CASCADE
);

-- Worker_Hirings Table: Manages the lifecycle of hiring a skilled worker for a job
CREATE TABLE Worker_Hirings (
    job_id INT AUTO_INCREMENT PRIMARY KEY,
    worker_id INT NOT NULL,
    client_id INT NOT NULL,
    job_description TEXT NOT NULL,
    job_date DATE NOT NULL,
    estimated_hours INT NOT NULL,
    total_cost DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'approved', 'in_progress', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (worker_id) REFERENCES Workers(worker_id) ON DELETE CASCADE,
    FOREIGN KEY (client_id) REFERENCES Users(user_id) ON DELETE CASCADE
);

-- Reviews Table: Unified table for user reviews (users can review tools they rented OR workers they hired)
CREATE TABLE Reviews (
    review_id INT AUTO_INCREMENT PRIMARY KEY,
    reviewer_id INT NOT NULL,
    target_type ENUM('tool', 'worker') NOT NULL,
    target_id INT NOT NULL, -- Logical reference: tool_id if target_type is 'tool', worker_id if 'worker'
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reviewer_id) REFERENCES Users(user_id) ON DELETE CASCADE
);


-- ======================================================================
-- Mock Data Insertion
-- ======================================================================

-- 1. Insert Mock Users
INSERT INTO Users (first_name, last_name, email, password_hash, phone_number, address, role) VALUES
('John', 'Doe', 'admin@neighbournet.com', 'hashed_pw_admin', '555-0100', '100 Admin Way', 'admin'),
('Jane', 'Smith', 'jane.smith@example.com', 'hashed_pw_user1', '555-0101', '123 Maple St', 'user'),
('Mike', 'Johnson', 'mike.j@example.com', 'hashed_pw_user2', '555-0102', '456 Oak Rd', 'user'),
('Sarah', 'Williams', 'sarah.w@example.com', 'hashed_pw_user3', '555-0103', '789 Pine Ave', 'user'),
('David', 'Brown', 'david.b@example.com', 'hashed_pw_user4', '555-0104', '321 Elm St', 'user');

-- 2. Insert Mock Tools
INSERT INTO Tools (owner_id, title, description, category, condition_status, daily_rate, image_url, is_available) VALUES
(2, 'Bosch Power Drill', 'Cordless drill with 2 battery packs. Great for home DIY.', 'Power Tools', 'Excellent', 25.00, 'https://example.com/drill.jpg', TRUE),
(2, 'Gasoline Lawn Mower', 'Honda 21-inch gas-powered lawn mower. Runs perfectly.', 'Gardening', 'Good', 40.00, 'https://example.com/mower.jpg', TRUE),
(3, '10ft Extension Ladder', 'Sturdy aluminum extension ladder, lightweight.', 'Hardware', 'Good', 15.00, 'https://example.com/ladder.jpg', TRUE),
(4, 'Makita Circular Saw', 'Corded circular saw with a fresh wood cutting blade.', 'Power Tools', 'Fair', 20.00, 'https://example.com/saw.jpg', FALSE),
(4, 'Pressure Washer', 'Electric pressure washer, perfect for driveway cleaning.', 'Cleaning', 'Excellent', 35.00, 'https://example.com/washer.jpg', TRUE);

-- 3. Insert Mock Workers (Linking users to worker profiles)
INSERT INTO Workers (user_id, profession, experience_years, hourly_rate, bio, is_available) VALUES
(3, 'Plumber', 8, 50.00, 'Experienced plumber for residential repairs, pipe fixing, and installations.', TRUE),
(4, 'Electrician', 5, 60.00, 'Licensed electrician. Fast and reliable work. Can handle wiring, lighting, and electrical panels.', TRUE),
(5, 'Carpenter', 12, 45.00, 'Master carpenter specializing in custom furniture and minor home woodwork repairs.', TRUE);

-- 4. Insert Mock Tool Rentals
INSERT INTO Tool_Rentals (tool_id, renter_id, start_date, end_date, total_cost, status) VALUES
(1, 3, '2026-04-01', '2026-04-03', 75.00, 'approved'),
(3, 2, '2026-04-05', '2026-04-05', 15.00, 'pending'),
(5, 2, '2026-03-20', '2026-03-21', 70.00, 'completed');

-- 5. Insert Mock Worker Hirings
INSERT INTO Worker_Hirings (worker_id, client_id, job_description, job_date, estimated_hours, total_cost, status) VALUES
(1, 2, 'Fixing a leaking sink in the master bathroom.', '2026-04-10', 2, 100.00, 'approved'),
(2, 2, 'Installing new ceiling fan and lights in living room.', '2026-04-12', 4, 240.00, 'pending'),
(3, 3, 'Repairing broken wooden patio chair.', '2026-03-15', 3, 135.00, 'completed');

-- 6. Insert Mock Reviews
INSERT INTO Reviews (reviewer_id, target_type, target_id, rating, comment) VALUES
(3, 'tool', 1, 5, 'Drill worked perfectly and had a full battery. Jane was very responsive.'),
(2, 'worker', 3, 5, 'David did a fantastic job on the chair. Looks good as new!'),
(2, 'tool', 5, 4, 'Pressure washer was strong, but the hose had a tiny leak.');


-- ======================================================================
-- 7. Views (Including Aggregate Functions)
-- ======================================================================

-- View 1: See all available tools seamlessly combined with their owner's details
CREATE OR REPLACE VIEW Available_Tools_View AS
SELECT t.tool_id, t.title, t.category, t.daily_rate, u.first_name, u.last_name, u.phone_number
FROM Tools t
JOIN Users u ON t.owner_id = u.user_id
WHERE t.is_available = TRUE;

-- View 2: Demonstrating Aggregate Functions (AVG, COUNT) to get worker ratings
CREATE OR REPLACE VIEW Worker_Ratings_View AS
SELECT w.worker_id, u.first_name, u.last_name, w.profession, 
       AVG(r.rating) AS average_rating, 
       COUNT(r.review_id) AS total_reviews
FROM Workers w
JOIN Users u ON w.user_id = u.user_id
LEFT JOIN Reviews r ON (w.worker_id = r.target_id AND r.target_type = 'worker')
GROUP BY w.worker_id, u.first_name, u.last_name, w.profession;


-- ======================================================================
-- 8. Triggers
-- ======================================================================
DELIMITER //

DROP TRIGGER IF EXISTS after_rental_status_update //
-- Trigger 1: Automatically manage tool availability based on rental status
CREATE TRIGGER after_rental_status_update
AFTER UPDATE ON Tool_Rentals
FOR EACH ROW
BEGIN
    -- If a rental status changes to 'active', mark the tool as unavailable
    IF NEW.status = 'active' AND OLD.status != 'active' THEN
        UPDATE Tools SET is_available = FALSE WHERE tool_id = NEW.tool_id;
    END IF;
    
    -- If a rental is returned/completed, make the tool available again
    IF NEW.status = 'completed' AND OLD.status != 'completed' THEN
        UPDATE Tools SET is_available = TRUE WHERE tool_id = NEW.tool_id;
    END IF;
END //

DROP TRIGGER IF EXISTS before_tool_insert //
-- Trigger 2: Data integrity check to ensure a tool's daily rate is never negative
CREATE TRIGGER before_tool_insert
BEFORE INSERT ON Tools
FOR EACH ROW
BEGIN
    IF NEW.daily_rate < 0 THEN
        SET NEW.daily_rate = 0;
    END IF;
END //

DELIMITER ;


-- ======================================================================
-- 9. Aggregate Functions & Delete Statements Execution Examples
-- ======================================================================

-- Example: Aggregate function (SUM) to calculate the total revenue from completed rentals
SELECT SUM(total_cost) AS total_revenue 
FROM Tool_Rentals 
WHERE status = 'completed';

-- Example: Aggregate function (COUNT) to calculate total tools registered on the platform
SELECT COUNT(*) AS total_tools_registered 
FROM Tools;

-- Example: DELETE Statement
-- Insert a temporary unverified user, then demonstrate the DELETE command by removing them
INSERT INTO Users (first_name, last_name, email, password_hash, role) 
VALUES ('Spam', 'Bot', 'spam@example.com', 'temp123', 'user');

DELETE FROM Users 
WHERE email = 'spam@example.com';
