CREATE DATABASE IF NOT EXISTS homeservice_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE homeservice_db;

CREATE TABLE IF NOT EXISTS bookings (
  id VARCHAR(40) PRIMARY KEY,
  user_id VARCHAR(40) NOT NULL,
  provider_id VARCHAR(40) NOT NULL,
  user_name VARCHAR(120) NOT NULL,
  provider_name VARCHAR(120) NOT NULL,
  problem TEXT NOT NULL,
  service_date DATE NOT NULL,
  service_time VARCHAR(50) NOT NULL,
  address VARCHAR(255) NOT NULL,
  status ENUM('pending', 'confirmed', 'cancelled', 'completed') NOT NULL DEFAULT 'pending',
  conv_id VARCHAR(60) DEFAULT NULL,
  created_at DATETIME NOT NULL,
  INDEX idx_user_id (user_id),
  INDEX idx_provider_id (provider_id),
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
);

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(40) PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('user', 'provider') NOT NULL DEFAULT 'user',
  phone VARCHAR(30) DEFAULT '',
  provider_id VARCHAR(40) DEFAULT NULL,
  created_at DATETIME NOT NULL,
  INDEX idx_users_role (role),
  INDEX idx_users_provider_id (provider_id)
);

INSERT INTO users (id, name, email, password_hash, role, phone, provider_id, created_at)
VALUES
  ('u1', 'Demo User', 'user@demo.com', '$2y$10$mDwhTbtg3GI2c5TQbKD.gOO/uUQxZ7BLxhEvLs7lLsC269g38H/m2', 'user', '+880 1700-000001', NULL, NOW()),
  ('u2', 'Demo Provider', 'provider@demo.com', '$2y$10$mDwhTbtg3GI2c5TQbKD.gOO/uUQxZ7BLxhEvLs7lLsC269g38H/m2', 'provider', '+880 1711-123456', 'p1', NOW()),
  ('u3', 'Karim Electricals', 'karim@demo.com', '$2y$10$mDwhTbtg3GI2c5TQbKD.gOO/uUQxZ7BLxhEvLs7lLsC269g38H/m2', 'provider', '+880 1811-654321', 'p2', NOW())
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  password_hash = VALUES(password_hash),
  role = VALUES(role),
  phone = VALUES(phone),
  provider_id = VALUES(provider_id);

