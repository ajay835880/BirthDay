-- ========================================================
-- Birthday Surprise Web Application - Database Schema
-- ========================================================

CREATE DATABASE IF NOT EXISTS birthday_surprise
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE birthday_surprise;

-- ========================================================
-- Table: birthday_surprises
-- Stores all birthday surprise configurations
-- ========================================================

CREATE TABLE IF NOT EXISTS birthday_surprises (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(20) NOT NULL,
  birthday_name VARCHAR(100) NOT NULL,
  birthday_email VARCHAR(255) NOT NULL,
  sender_name VARCHAR(100) NOT NULL,
  relationship VARCHAR(50) NOT NULL DEFAULT 'Friend',
  theme VARCHAR(20) NOT NULL DEFAULT 'purple',
  message TEXT NULL,
  photo VARCHAR(500) NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

  PRIMARY KEY (id),
  UNIQUE KEY uk_slug (slug),
  KEY idx_birthday_email (birthday_email),
  KEY idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ========================================================
-- Sample data (optional - for testing)
-- ========================================================

-- INSERT INTO birthday_surprises 
-- (slug, birthday_name, birthday_email, sender_name, relationship, theme, message)
-- VALUES 
-- ('TestSlug01', 'Satguru', 'satguru@example.com', 'Ajay', 'Best Friend', 'purple', 
--  'Wishing you the happiest birthday filled with love and joy!');
