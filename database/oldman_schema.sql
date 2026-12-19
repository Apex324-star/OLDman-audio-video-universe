-- 1. Create and select the database
CREATE DATABASE IF NOT EXISTS oldman_db;
USE oldman_db;

-- 2. Drop existing tables if resetting completely (in correct order for foreign keys)
DROP TABLE IF EXISTS user_follows;
DROP TABLE IF EXISTS user_profiles;
DROP TABLE IF EXISTS user_videos;
DROP TABLE IF EXISTS user_interests;
DROP TABLE IF EXISTS users;

-- 3. Users table (stores authentication details)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. User Interests table (stores selected onboarding interests)
CREATE TABLE user_interests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    interest VARCHAR(100) NOT NULL,
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
);

-- 5. User Videos table (stores uploaded media details matching your Flask backend and templates)
CREATE TABLE user_videos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    visibility VARCHAR(20) DEFAULT 'public',
    video_url VARCHAR(255) NOT NULL,
    thumbnail_url VARCHAR(255),
    category VARCHAR(50) DEFAULT 'General',
    media_type VARCHAR(20) DEFAULT 'video',
    views_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
);

-- 6. User Profiles table (stores user bios, profile pictures, and badges)
CREATE TABLE user_profiles (
    username VARCHAR(50) PRIMARY KEY,
    full_name VARCHAR(100),
    bio TEXT,
    profile_pic VARCHAR(255),
    cover_pic VARCHAR(255),
    is_verified BOOLEAN DEFAULT FALSE,
    monetization_enabled BOOLEAN DEFAULT FALSE,
    social_github VARCHAR(100),
    social_twitter VARCHAR(100),
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
);

-- 7. User Follows table (tracks follower and following relationships)
CREATE TABLE user_follows (
    id INT AUTO_INCREMENT PRIMARY KEY,
    follower_username VARCHAR(50) NOT NULL,
    following_username VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (follower_username) REFERENCES users(username) ON DELETE CASCADE,
    FOREIGN KEY (following_username) REFERENCES users(username) ON DELETE CASCADE,
    UNIQUE KEY unique_follow (follower_username, following_username)
);