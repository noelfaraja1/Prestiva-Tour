-- Royal Tour East Africa 2027 - Complete Database Schema
-- Database: royal_tour_ea_2027
-- Last Updated: 2026-06-11

-- ============================================================================
-- CORE TABLES
-- ============================================================================

-- Countries Table
CREATE TABLE IF NOT EXISTS countries (
  id INT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(2) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  flag_emoji VARCHAR(10),
  capital VARCHAR(100),
  currency VARCHAR(3),
  timezone VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_code (code),
  INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Cities Table
CREATE TABLE IF NOT EXISTS cities (
  id INT PRIMARY KEY AUTO_INCREMENT,
  country_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE CASCADE,
  INDEX idx_country (country_id),
  INDEX idx_name (name),
  INDEX idx_coordinates (latitude, longitude)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- USER MANAGEMENT TABLES
-- ============================================================================

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  date_of_birth DATE,
  nationality VARCHAR(2) REFERENCES countries(code),
  profile_picture_url VARCHAR(500),
  is_email_verified BOOLEAN DEFAULT FALSE,
  is_phone_verified BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  two_factor_enabled BOOLEAN DEFAULT FALSE,
  last_login_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  INDEX idx_email (email),
  INDEX idx_phone (phone),
  INDEX idx_is_active (is_active),
  INDEX idx_created_at (created_at),
  FULLTEXT INDEX ft_name (first_name, last_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- User Profiles Table
CREATE TABLE IF NOT EXISTS user_profiles (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT UNIQUE NOT NULL,
  bio TEXT,
  company_name VARCHAR(255),
  job_title VARCHAR(100),
  website_url VARCHAR(500),
  country_id INT,
  city_id INT,
  address VARCHAR(255),
  postal_code VARCHAR(20),
  language_preference VARCHAR(10) DEFAULT 'en',
  currency_preference VARCHAR(3) DEFAULT 'USD',
  newsletter_subscribed BOOLEAN DEFAULT TRUE,
  marketing_consent BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE SET NULL,
  FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE SET NULL,
  INDEX idx_user (user_id),
  INDEX idx_country (country_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Roles Table
CREATE TABLE IF NOT EXISTS roles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  is_system_role BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- User Roles Table (Many-to-Many)
CREATE TABLE IF NOT EXISTS user_roles (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  role_id INT NOT NULL,
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  assigned_by BIGINT,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
  FOREIGN KEY (assigned_by) REFERENCES users(id) ON DELETE SET NULL,
  UNIQUE KEY unique_user_role (user_id, role_id),
  INDEX idx_role (role_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Permissions Table
CREATE TABLE IF NOT EXISTS permissions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) UNIQUE NOT NULL,
  description TEXT,
  category VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Role Permissions Table (Many-to-Many)
CREATE TABLE IF NOT EXISTS role_permissions (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  role_id INT NOT NULL,
  permission_id INT NOT NULL,
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
  FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE,
  UNIQUE KEY unique_role_permission (role_id, permission_id),
  INDEX idx_permission (permission_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- AUTHENTICATION & SECURITY TABLES
-- ============================================================================

-- API Keys Table
CREATE TABLE IF NOT EXISTS api_keys (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT,
  name VARCHAR(255) NOT NULL,
  key_hash VARCHAR(255) UNIQUE NOT NULL,
  last_used_at TIMESTAMP,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (user_id),
  INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Login History Table
CREATE TABLE IF NOT EXISTS login_history (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  ip_address VARCHAR(45),
  user_agent TEXT,
  login_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  logout_at TIMESTAMP,
  device_type VARCHAR(50),
  browser_name VARCHAR(100),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (user_id),
  INDEX idx_login_at (login_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Two Factor Authentication
CREATE TABLE IF NOT EXISTS two_factor_auth (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT UNIQUE NOT NULL,
  secret_key VARCHAR(255),
  backup_codes JSON,
  is_enabled BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Password Reset Tokens
CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  token_hash VARCHAR(255) UNIQUE NOT NULL,
  used_at TIMESTAMP,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (user_id),
  INDEX idx_expires_at (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- AFCON 2027 TABLES
-- ============================================================================

-- AFCON Teams Table
CREATE TABLE IF NOT EXISTS afcon_teams (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  country_id INT,
  coach_name VARCHAR(100),
  logo_url VARCHAR(500),
  description TEXT,
  founded_year INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE SET NULL,
  INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AFCON Players Table
CREATE TABLE IF NOT EXISTS afcon_players (
  id INT PRIMARY KEY AUTO_INCREMENT,
  team_id INT NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  jersey_number INT,
  position VARCHAR(20),
  date_of_birth DATE,
  height INT,
  weight INT,
  photo_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (team_id) REFERENCES afcon_teams(id) ON DELETE CASCADE,
  INDEX idx_team (team_id),
  FULLTEXT INDEX ft_name (first_name, last_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AFCON Stadiums Table
CREATE TABLE IF NOT EXISTS afcon_stadiums (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  city_id INT NOT NULL,
  country_id INT NOT NULL,
  capacity INT,
  built_year INT,
  surface_type VARCHAR(50),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE RESTRICT,
  FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE RESTRICT,
  INDEX idx_name (name),
  INDEX idx_city (city_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AFCON Matches Table
CREATE TABLE IF NOT EXISTS afcon_matches (
  id INT PRIMARY KEY AUTO_INCREMENT,
  home_team_id INT NOT NULL,
  away_team_id INT NOT NULL,
  stadium_id INT NOT NULL,
  match_date DATETIME NOT NULL,
  status VARCHAR(50) DEFAULT 'SCHEDULED',
  home_score INT,
  away_score INT,
  match_type VARCHAR(50),
  group_name VARCHAR(10),
  round VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (home_team_id) REFERENCES afcon_teams(id) ON DELETE RESTRICT,
  FOREIGN KEY (away_team_id) REFERENCES afcon_teams(id) ON DELETE RESTRICT,
  FOREIGN KEY (stadium_id) REFERENCES afcon_stadiums(id) ON DELETE RESTRICT,
  INDEX idx_match_date (match_date),
  INDEX idx_status (status),
  INDEX idx_teams (home_team_id, away_team_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AFCON Tickets Table
CREATE TABLE IF NOT EXISTS afcon_tickets (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  match_id INT NOT NULL,
  ticket_type VARCHAR(50) NOT NULL,
  seat_category VARCHAR(50),
  section VARCHAR(50),
  seat_number VARCHAR(20),
  price DECIMAL(10, 2) NOT NULL,
  quantity_available INT,
  quantity_sold INT DEFAULT 0,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (match_id) REFERENCES afcon_matches(id) ON DELETE CASCADE,
  INDEX idx_match (match_id),
  INDEX idx_type (ticket_type),
  INDEX idx_available (is_available)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AFCON Ticket Bookings Table
CREATE TABLE IF NOT EXISTS afcon_bookings (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  match_id INT NOT NULL,
  ticket_id BIGINT NOT NULL,
  quantity INT NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  transaction_id VARCHAR(255),
  booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (match_id) REFERENCES afcon_matches(id) ON DELETE RESTRICT,
  FOREIGN KEY (ticket_id) REFERENCES afcon_tickets(id) ON DELETE RESTRICT,
  INDEX idx_user (user_id),
  INDEX idx_match (match_id),
  INDEX idx_status (status),
  INDEX idx_booking_date (booking_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AFCON Predictions Table
CREATE TABLE IF NOT EXISTS afcon_predictions (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  match_id INT NOT NULL,
  predicted_home_score INT,
  predicted_away_score INT,
  predicted_result VARCHAR(10),
  is_correct BOOLEAN,
  points_earned INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (match_id) REFERENCES afcon_matches(id) ON DELETE CASCADE,
  UNIQUE KEY unique_prediction (user_id, match_id),
  INDEX idx_user (user_id),
  INDEX idx_match (match_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AFCON Fantasy League Table
CREATE TABLE IF NOT EXISTS afcon_fantasy_leagues (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  league_name VARCHAR(255) NOT NULL,
  league_code VARCHAR(100) UNIQUE,
  created_by BIGINT NOT NULL,
  max_participants INT,
  entry_fee DECIMAL(10, 2),
  prize_pool DECIMAL(12, 2),
  status VARCHAR(50) DEFAULT 'ACTIVE',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_created_by (created_by),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AFCON Fantasy Team Members Table
CREATE TABLE IF NOT EXISTS afcon_fantasy_teams (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  league_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  team_name VARCHAR(255),
  total_points INT DEFAULT 0,
  rank INT,
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (league_id) REFERENCES afcon_fantasy_leagues(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_league_user (league_id, user_id),
  INDEX idx_league (league_id),
  INDEX idx_rank (rank)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AFCON Fan Discussions Table
CREATE TABLE IF NOT EXISTS afcon_fan_discussions (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  match_id INT,
  team_id INT,
  user_id BIGINT NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  likes_count INT DEFAULT 0,
  comments_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (match_id) REFERENCES afcon_matches(id) ON DELETE CASCADE,
  FOREIGN KEY (team_id) REFERENCES afcon_teams(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_match (match_id),
  INDEX idx_team (team_id),
  INDEX idx_user (user_id),
  INDEX idx_created_at (created_at),
  FULLTEXT INDEX ft_title_content (title, content)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- AFCON Fan Discussion Comments Table
CREATE TABLE IF NOT EXISTS afcon_discussion_comments (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  discussion_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  content TEXT NOT NULL,
  likes_count INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (discussion_id) REFERENCES afcon_fan_discussions(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_discussion (discussion_id),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- MISS WORLD 2027 TABLES
-- ============================================================================

-- Miss World Contestants Table
CREATE TABLE IF NOT EXISTS missworld_contestants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  country_id INT NOT NULL,
  date_of_birth DATE,
  height INT,
  photo_url VARCHAR(500),
  bio TEXT,
  talent_description TEXT,
  social_media_handles JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE RESTRICT,
  INDEX idx_country (country_id),
  FULLTEXT INDEX ft_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Miss World Events Table
CREATE TABLE IF NOT EXISTS missworld_events (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  event_date DATETIME NOT NULL,
  venue_id INT,
  event_type VARCHAR(100),
  status VARCHAR(50) DEFAULT 'SCHEDULED',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_event_date (event_date),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Miss World Venues Table
CREATE TABLE IF NOT EXISTS missworld_venues (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  city_id INT NOT NULL,
  country_id INT NOT NULL,
  capacity INT,
  address VARCHAR(255),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE RESTRICT,
  FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE RESTRICT,
  INDEX idx_city (city_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Miss World Tickets Table
CREATE TABLE IF NOT EXISTS missworld_tickets (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  event_id INT NOT NULL,
  ticket_type VARCHAR(50) NOT NULL,
  section VARCHAR(50),
  price DECIMAL(10, 2) NOT NULL,
  quantity_available INT,
  quantity_sold INT DEFAULT 0,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (event_id) REFERENCES missworld_events(id) ON DELETE CASCADE,
  INDEX idx_event (event_id),
  INDEX idx_type (ticket_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Miss World Gala Packages Table
CREATE TABLE IF NOT EXISTS missworld_gala_packages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(12, 2) NOT NULL,
  includes JSON,
  max_capacity INT,
  availability_count INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Miss World Bookings Table
CREATE TABLE IF NOT EXISTS missworld_bookings (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  ticket_id BIGINT,
  package_id INT,
  quantity INT NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (ticket_id) REFERENCES missworld_tickets(id) ON DELETE RESTRICT,
  FOREIGN KEY (package_id) REFERENCES missworld_gala_packages(id) ON DELETE RESTRICT,
  INDEX idx_user (user_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TOURISM TABLES
-- ============================================================================

-- Attractions Table
CREATE TABLE IF NOT EXISTS attractions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  country_id INT NOT NULL,
  city_id INT,
  category VARCHAR(100),
  description TEXT,
  best_season_start INT,
  best_season_end INT,
  difficulty_level VARCHAR(50),
  entrance_fee DECIMAL(10, 2),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  main_image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE RESTRICT,
  FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE SET NULL,
  INDEX idx_country (country_id),
  INDEX idx_category (category),
  FULLTEXT INDEX ft_name_description (name, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tours Table
CREATE TABLE IF NOT EXISTS tours (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  tour_operator_id BIGINT NOT NULL,
  description TEXT,
  duration_days INT,
  start_city_id INT,
  end_city_id INT,
  tour_type VARCHAR(50),
  group_size INT,
  difficulty_level VARCHAR(50),
  price_per_person DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500),
  is_active BOOLEAN DEFAULT TRUE,
  rating DECIMAL(3, 2),
  total_reviews INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (tour_operator_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (start_city_id) REFERENCES cities(id) ON DELETE SET NULL,
  FOREIGN KEY (end_city_id) REFERENCES cities(id) ON DELETE SET NULL,
  INDEX idx_operator (tour_operator_id),
  INDEX idx_type (tour_type),
  INDEX idx_rating (rating),
  FULLTEXT INDEX ft_name_description (name, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tour Itineraries Table
CREATE TABLE IF NOT EXISTS tour_itineraries (
  id INT PRIMARY KEY AUTO_INCREMENT,
  tour_id INT NOT NULL,
  day_number INT NOT NULL,
  title VARCHAR(255),
  description TEXT,
  location_id INT,
  activities JSON,
  meals_included VARCHAR(100),
  accommodation_type VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE,
  FOREIGN KEY (location_id) REFERENCES attractions(id) ON DELETE SET NULL,
  INDEX idx_tour (tour_id),
  UNIQUE KEY unique_tour_day (tour_id, day_number)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tour Bookings Table
CREATE TABLE IF NOT EXISTS tour_bookings (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  tour_id INT NOT NULL,
  departure_date DATE NOT NULL,
  number_of_people INT NOT NULL,
  total_price DECIMAL(12, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE RESTRICT,
  INDEX idx_user (user_id),
  INDEX idx_tour (tour_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tour Reviews Table
CREATE TABLE IF NOT EXISTS tour_reviews (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  tour_id INT NOT NULL,
  user_id BIGINT NOT NULL,
  booking_id BIGINT,
  rating INT NOT NULL,
  review_text TEXT,
  would_recommend BOOLEAN,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (booking_id) REFERENCES tour_bookings(id) ON DELETE SET NULL,
  INDEX idx_tour (tour_id),
  INDEX idx_rating (rating),
  UNIQUE KEY unique_user_tour_review (user_id, tour_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Safari Packages Table
CREATE TABLE IF NOT EXISTS safari_packages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  primary_park_id INT NOT NULL,
  duration_days INT,
  price_per_person DECIMAL(10, 2) NOT NULL,
  package_type VARCHAR(50),
  difficulty_level VARCHAR(50),
  group_size INT,
  includes_accommodation BOOLEAN DEFAULT FALSE,
  includes_meals BOOLEAN DEFAULT FALSE,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (primary_park_id) REFERENCES attractions(id) ON DELETE RESTRICT,
  INDEX idx_type (package_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- ACCOMMODATION TABLES
-- ============================================================================

-- Accommodations Table
CREATE TABLE IF NOT EXISTS accommodations (
  id INT PRIMARY KEY AUTO_INCREMENT,
  owner_id BIGINT NOT NULL,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL,
  city_id INT NOT NULL,
  country_id INT NOT NULL,
  address VARCHAR(255),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  star_rating INT,
  description TEXT,
  check_in_time TIME,
  check_out_time TIME,
  main_image_url VARCHAR(500),
  is_active BOOLEAN DEFAULT TRUE,
  rating DECIMAL(3, 2),
  total_reviews INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE RESTRICT,
  FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE RESTRICT,
  INDEX idx_owner (owner_id),
  INDEX idx_type (type),
  INDEX idx_city (city_id),
  INDEX idx_rating (rating),
  FULLTEXT INDEX ft_name_description (name, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Accommodation Amenities Table
CREATE TABLE IF NOT EXISTS accommodation_amenities (
  id INT PRIMARY KEY AUTO_INCREMENT,
  accommodation_id INT NOT NULL,
  amenity_name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (accommodation_id) REFERENCES accommodations(id) ON DELETE CASCADE,
  INDEX idx_accommodation (accommodation_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Accommodation Rooms Table
CREATE TABLE IF NOT EXISTS accommodation_rooms (
  id INT PRIMARY KEY AUTO_INCREMENT,
  accommodation_id INT NOT NULL,
  room_type VARCHAR(100) NOT NULL,
  number_of_rooms INT,
  capacity INT,
  base_price_per_night DECIMAL(10, 2) NOT NULL,
  description TEXT,
  amenities JSON,
  images JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (accommodation_id) REFERENCES accommodations(id) ON DELETE CASCADE,
  INDEX idx_accommodation (accommodation_id),
  INDEX idx_type (room_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Accommodation Availability Table
CREATE TABLE IF NOT EXISTS accommodation_availability (
  id INT PRIMARY KEY AUTO_INCREMENT,
  room_id INT NOT NULL,
  available_date DATE NOT NULL,
  available_rooms INT,
  price_per_night DECIMAL(10, 2),
  min_stay_days INT DEFAULT 1,
  max_stay_days INT,
  is_blocked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (room_id) REFERENCES accommodation_rooms(id) ON DELETE CASCADE,
  UNIQUE KEY unique_room_date (room_id, available_date),
  INDEX idx_date (available_date),
  INDEX idx_room (room_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Accommodation Bookings Table
CREATE TABLE IF NOT EXISTS accommodation_bookings (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  accommodation_id INT NOT NULL,
  room_id INT NOT NULL,
  check_in_date DATE NOT NULL,
  check_out_date DATE NOT NULL,
  number_of_rooms INT NOT NULL,
  number_of_guests INT NOT NULL,
  total_price DECIMAL(12, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  special_requests TEXT,
  booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (accommodation_id) REFERENCES accommodations(id) ON DELETE RESTRICT,
  FOREIGN KEY (room_id) REFERENCES accommodation_rooms(id) ON DELETE RESTRICT,
  INDEX idx_user (user_id),
  INDEX idx_accommodation (accommodation_id),
  INDEX idx_status (status),
  INDEX idx_dates (check_in_date, check_out_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Accommodation Reviews Table
CREATE TABLE IF NOT EXISTS accommodation_reviews (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  accommodation_id INT NOT NULL,
  user_id BIGINT NOT NULL,
  booking_id BIGINT,
  rating INT NOT NULL,
  cleanliness_rating INT,
  comfort_rating INT,
  service_rating INT,
  value_rating INT,
  review_text TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (accommodation_id) REFERENCES accommodations(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (booking_id) REFERENCES accommodation_bookings(id) ON DELETE SET NULL,
  INDEX idx_accommodation (accommodation_id),
  INDEX idx_rating (rating),
  UNIQUE KEY unique_user_accommodation (user_id, accommodation_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- TRANSPORTATION TABLES
-- ============================================================================

-- Flights Table
CREATE TABLE IF NOT EXISTS flights (
  id INT PRIMARY KEY AUTO_INCREMENT,
  airline_id BIGINT NOT NULL,
  flight_number VARCHAR(20) NOT NULL,
  departure_city_id INT NOT NULL,
  arrival_city_id INT NOT NULL,
  departure_time DATETIME NOT NULL,
  arrival_time DATETIME NOT NULL,
  aircraft_type VARCHAR(50),
  total_seats INT,
  seats_available INT,
  base_price DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'SCHEDULED',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (airline_id) REFERENCES users(id) ON DELETE RESTRICT,
  FOREIGN KEY (departure_city_id) REFERENCES cities(id) ON DELETE RESTRICT,
  FOREIGN KEY (arrival_city_id) REFERENCES cities(id) ON DELETE RESTRICT,
  INDEX idx_airline (airline_id),
  INDEX idx_departure (departure_time),
  INDEX idx_cities (departure_city_id, arrival_city_id),
  UNIQUE KEY unique_flight (airline_id, flight_number, departure_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Flight Bookings Table
CREATE TABLE IF NOT EXISTS flight_bookings (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  flight_id INT NOT NULL,
  seat_class VARCHAR(50),
  number_of_seats INT NOT NULL,
  total_price DECIMAL(12, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  booking_reference VARCHAR(50) UNIQUE,
  booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (flight_id) REFERENCES flights(id) ON DELETE RESTRICT,
  INDEX idx_user (user_id),
  INDEX idx_flight (flight_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Train Bookings Table
CREATE TABLE IF NOT EXISTS train_bookings (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  train_name VARCHAR(100),
  departure_city_id INT NOT NULL,
  arrival_city_id INT NOT NULL,
  departure_date DATE NOT NULL,
  number_of_passengers INT NOT NULL,
  coach_class VARCHAR(50),
  total_price DECIMAL(12, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (departure_city_id) REFERENCES cities(id) ON DELETE RESTRICT,
  FOREIGN KEY (arrival_city_id) REFERENCES cities(id) ON DELETE RESTRICT,
  INDEX idx_user (user_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Car Rentals Table
CREATE TABLE IF NOT EXISTS car_rentals (
  id INT PRIMARY KEY AUTO_INCREMENT,
  owner_id BIGINT NOT NULL,
  vehicle_type VARCHAR(50),
  brand VARCHAR(100),
  model VARCHAR(100),
  registration_number VARCHAR(50) UNIQUE,
  capacity INT,
  daily_price DECIMAL(10, 2) NOT NULL,
  is_available BOOLEAN DEFAULT TRUE,
  image_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_owner (owner_id),
  INDEX idx_available (is_available)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Car Rental Bookings Table
CREATE TABLE IF NOT EXISTS car_rental_bookings (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  car_id INT NOT NULL,
  pickup_date DATE NOT NULL,
  return_date DATE NOT NULL,
  pickup_location_id INT,
  return_location_id INT,
  number_of_days INT,
  daily_price DECIMAL(10, 2),
  total_price DECIMAL(12, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  special_requests TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (car_id) REFERENCES car_rentals(id) ON DELETE RESTRICT,
  FOREIGN KEY (pickup_location_id) REFERENCES cities(id) ON DELETE SET NULL,
  FOREIGN KEY (return_location_id) REFERENCES cities(id) ON DELETE SET NULL,
  INDEX idx_user (user_id),
  INDEX idx_car (car_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- INVESTMENT TABLES
-- ============================================================================

-- Investment Categories Table
CREATE TABLE IF NOT EXISTS investment_categories (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  icon_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Investments Table
CREATE TABLE IF NOT EXISTS investments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  seller_id BIGINT NOT NULL,
  category_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  min_investment DECIMAL(15, 2),
  max_investment DECIMAL(15, 2),
  required_capital DECIMAL(15, 2),
  current_raised DECIMAL(15, 2) DEFAULT 0,
  expected_roi DECIMAL(5, 2),
  investment_period INT,
  risk_level VARCHAR(50),
  location VARCHAR(255),
  documents JSON,
  status VARCHAR(50) DEFAULT 'ACTIVE',
  verified_by BIGINT,
  verification_date DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES investment_categories(id) ON DELETE RESTRICT,
  FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_seller (seller_id),
  INDEX idx_category (category_id),
  INDEX idx_status (status),
  INDEX idx_roi (expected_roi),
  FULLTEXT INDEX ft_title_description (title, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Investment Applications Table
CREATE TABLE IF NOT EXISTS investment_applications (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  investment_id INT NOT NULL,
  investor_id BIGINT NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  message TEXT,
  applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (investment_id) REFERENCES investments(id) ON DELETE CASCADE,
  FOREIGN KEY (investor_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_investment (investment_id),
  INDEX idx_investor (investor_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Investment Meetings Table
CREATE TABLE IF NOT EXISTS investment_meetings (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  investment_id INT NOT NULL,
  initiator_id BIGINT NOT NULL,
  participant_id BIGINT NOT NULL,
  meeting_date DATETIME NOT NULL,
  meeting_type VARCHAR(50),
  meeting_location VARCHAR(255),
  status VARCHAR(50) DEFAULT 'SCHEDULED',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (investment_id) REFERENCES investments(id) ON DELETE CASCADE,
  FOREIGN KEY (initiator_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (participant_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_investment (investment_id),
  INDEX idx_meeting_date (meeting_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Investment Analytics Table
CREATE TABLE IF NOT EXISTS investment_analytics (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  investment_id INT NOT NULL,
  total_investors INT DEFAULT 0,
  total_raised DECIMAL(15, 2) DEFAULT 0,
  average_investment DECIMAL(15, 2),
  investor_roi_tracking JSON,
  performance_data JSON,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (investment_id) REFERENCES investments(id) ON DELETE CASCADE,
  UNIQUE KEY unique_investment (investment_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- PAYMENT & TRANSACTION TABLES
-- ============================================================================

-- Payment Methods Table
CREATE TABLE IF NOT EXISTS payment_methods (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  method_type VARCHAR(50) NOT NULL,
  provider VARCHAR(50),
  account_identifier VARCHAR(255),
  is_default BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (user_id),
  INDEX idx_type (method_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Transactions Table
CREATE TABLE IF NOT EXISTS transactions (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  transaction_type VARCHAR(50) NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  payment_method_id BIGINT,
  related_booking_id BIGINT,
  reference_id VARCHAR(255) UNIQUE,
  status VARCHAR(50) DEFAULT 'PENDING',
  metadata JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (payment_method_id) REFERENCES payment_methods(id) ON DELETE SET NULL,
  INDEX idx_user (user_id),
  INDEX idx_status (status),
  INDEX idx_type (transaction_type),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Invoices Table
CREATE TABLE IF NOT EXISTS invoices (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  transaction_id BIGINT,
  invoice_number VARCHAR(50) UNIQUE NOT NULL,
  amount DECIMAL(15, 2) NOT NULL,
  tax_amount DECIMAL(10, 2),
  total_amount DECIMAL(15, 2),
  status VARCHAR(50) DEFAULT 'ISSUED',
  issued_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  due_date DATETIME,
  paid_date DATETIME,
  items JSON,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (transaction_id) REFERENCES transactions(id) ON DELETE SET NULL,
  INDEX idx_user (user_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- LOYALTY & REWARDS TABLES
-- ============================================================================

-- Loyalty Programs Table
CREATE TABLE IF NOT EXISTS loyalty_programs (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  tier_config JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- User Points Table
CREATE TABLE IF NOT EXISTS user_points (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT UNIQUE NOT NULL,
  total_points INT DEFAULT 0,
  available_points INT DEFAULT 0,
  redeemed_points INT DEFAULT 0,
  loyalty_tier VARCHAR(50) DEFAULT 'BRONZE',
  tier_since DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_tier (loyalty_tier)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Point Transactions Table
CREATE TABLE IF NOT EXISTS point_transactions (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  action_type VARCHAR(50) NOT NULL,
  points_amount INT NOT NULL,
  reason VARCHAR(255),
  related_booking_id BIGINT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (user_id),
  INDEX idx_action (action_type),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Referrals Table
CREATE TABLE IF NOT EXISTS referrals (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  referrer_id BIGINT NOT NULL,
  referred_user_id BIGINT,
  referral_code VARCHAR(100) UNIQUE NOT NULL,
  referral_url VARCHAR(500),
  status VARCHAR(50) DEFAULT 'PENDING',
  referred_at DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (referrer_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (referred_user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_referrer (referrer_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Referral Rewards Table
CREATE TABLE IF NOT EXISTS referral_rewards (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  referral_id BIGINT NOT NULL,
  reward_type VARCHAR(50),
  reward_value DECIMAL(12, 2),
  status VARCHAR(50) DEFAULT 'PENDING',
  claimed_at DATETIME,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (referral_id) REFERENCES referrals(id) ON DELETE CASCADE,
  INDEX idx_referral (referral_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- RESTAURANT & CATERING TABLES
-- ============================================================================

-- Restaurants Table
CREATE TABLE IF NOT EXISTS restaurants (
  id INT PRIMARY KEY AUTO_INCREMENT,
  owner_id BIGINT NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  cuisine_type VARCHAR(100),
  city_id INT NOT NULL,
  country_id INT NOT NULL,
  address VARCHAR(255),
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  phone_number VARCHAR(20),
  opening_hours JSON,
  average_bill DECIMAL(10, 2),
  rating DECIMAL(3, 2),
  total_reviews INT DEFAULT 0,
  image_url VARCHAR(500),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (city_id) REFERENCES cities(id) ON DELETE RESTRICT,
  FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE RESTRICT,
  INDEX idx_owner (owner_id),
  INDEX idx_city (city_id),
  INDEX idx_rating (rating),
  FULLTEXT INDEX ft_name_description (name, description)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Restaurant Menu Items Table
CREATE TABLE IF NOT EXISTS restaurant_menu_items (
  id INT PRIMARY KEY AUTO_INCREMENT,
  restaurant_id INT NOT NULL,
  item_name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500),
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE,
  INDEX idx_restaurant (restaurant_id),
  INDEX idx_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Catering Services Table
CREATE TABLE IF NOT EXISTS catering_services (
  id INT PRIMARY KEY AUTO_INCREMENT,
  restaurant_id INT NOT NULL,
  service_name VARCHAR(255) NOT NULL,
  description TEXT,
  min_headcount INT,
  max_headcount INT,
  price_per_person DECIMAL(10, 2) NOT NULL,
  service_type VARCHAR(100),
  available_dates JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE,
  INDEX idx_restaurant (restaurant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Restaurant Reservations Table
CREATE TABLE IF NOT EXISTS restaurant_reservations (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  restaurant_id INT NOT NULL,
  reservation_date DATE NOT NULL,
  reservation_time TIME NOT NULL,
  number_of_guests INT NOT NULL,
  special_requests TEXT,
  status VARCHAR(50) DEFAULT 'PENDING',
  reservation_code VARCHAR(50) UNIQUE,
  booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE RESTRICT,
  INDEX idx_user (user_id),
  INDEX idx_restaurant (restaurant_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Catering Bookings Table
CREATE TABLE IF NOT EXISTS catering_bookings (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  catering_service_id INT NOT NULL,
  event_date DATE NOT NULL,
  number_of_guests INT NOT NULL,
  total_price DECIMAL(12, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'PENDING',
  special_requests TEXT,
  booking_date DATETIME DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (catering_service_id) REFERENCES catering_services(id) ON DELETE RESTRICT,
  INDEX idx_user (user_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Restaurant Reviews Table
CREATE TABLE IF NOT EXISTS restaurant_reviews (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  restaurant_id INT NOT NULL,
  user_id BIGINT NOT NULL,
  booking_id BIGINT,
  rating INT NOT NULL,
  food_rating INT,
  service_rating INT,
  ambiance_rating INT,
  value_rating INT,
  review_text TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (booking_id) REFERENCES restaurant_reservations(id) ON DELETE SET NULL,
  INDEX idx_restaurant (restaurant_id),
  INDEX idx_rating (rating)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- NOTIFICATION & COMMUNICATION TABLES
-- ============================================================================

-- Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT NOT NULL,
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255),
  message TEXT,
  data JSON,
  is_read BOOLEAN DEFAULT FALSE,
  read_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_user (user_id),
  INDEX idx_is_read (is_read),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Email Templates Table
CREATE TABLE IF NOT EXISTS email_templates (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) UNIQUE NOT NULL,
  subject VARCHAR(255),
  body LONGTEXT,
  variables JSON,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- SMS Templates Table
CREATE TABLE IF NOT EXISTS sms_templates (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) UNIQUE NOT NULL,
  body VARCHAR(160),
  variables JSON,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- LOGGING & ANALYTICS TABLES
-- ============================================================================

-- Activity Logs Table
CREATE TABLE IF NOT EXISTS activity_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT,
  action VARCHAR(255) NOT NULL,
  entity_type VARCHAR(100),
  entity_id BIGINT,
  ip_address VARCHAR(45),
  user_agent TEXT,
  details JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_user (user_id),
  INDEX idx_action (action),
  INDEX idx_created_at (created_at),
  INDEX idx_entity (entity_type, entity_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Error Logs Table
CREATE TABLE IF NOT EXISTS error_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  error_message TEXT,
  error_code VARCHAR(50),
  stack_trace LONGTEXT,
  user_id BIGINT,
  endpoint VARCHAR(255),
  method VARCHAR(10),
  ip_address VARCHAR(45),
  severity VARCHAR(50) DEFAULT 'WARNING',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_severity (severity),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Analytics Events Table
CREATE TABLE IF NOT EXISTS analytics_events (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  user_id BIGINT,
  event_name VARCHAR(255),
  event_data JSON,
  session_id VARCHAR(255),
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_user (user_id),
  INDEX idx_event (event_name),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- ADMIN & CONTENT MANAGEMENT TABLES
-- ============================================================================

-- Content Management Table
CREATE TABLE IF NOT EXISTS content_management (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE,
  content_type VARCHAR(50),
  body LONGTEXT,
  featured_image_url VARCHAR(500),
  status VARCHAR(50) DEFAULT 'DRAFT',
  published_at DATETIME,
  author_id BIGINT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_status (status),
  INDEX idx_published_at (published_at),
  FULLTEXT INDEX ft_title_body (title, body)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Advertisements Table
CREATE TABLE IF NOT EXISTS advertisements (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  advertiser_id BIGINT NOT NULL,
  image_url VARCHAR(500),
  click_url VARCHAR(500),
  placement_location VARCHAR(100),
  start_date DATETIME NOT NULL,
  end_date DATETIME NOT NULL,
  budget DECIMAL(12, 2),
  status VARCHAR(50) DEFAULT 'PENDING',
  clicks INT DEFAULT 0,
  impressions INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (advertiser_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_status (status),
  INDEX idx_placement (placement_location)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

-- Create composite indexes for common queries
CREATE INDEX idx_user_bookings ON afcon_bookings(user_id, status);
CREATE INDEX idx_accommodation_dates ON accommodation_availability(room_id, available_date);
CREATE INDEX idx_flight_search ON flights(departure_city_id, arrival_city_id, departure_time);
CREATE INDEX idx_investment_search ON investments(category_id, status, expected_roi);
CREATE INDEX idx_tour_search ON tours(tour_type, price_per_person, rating);

-- ============================================================================
-- VIEWS FOR COMMON QUERIES
-- ============================================================================

-- View for user booking summary
CREATE OR REPLACE VIEW user_booking_summary AS
SELECT 
  u.id,
  u.email,
  COUNT(DISTINCT ab.id) as afcon_bookings,
  COUNT(DISTINCT mb.id) as missworld_bookings,
  COUNT(DISTINCT tb.id) as tour_bookings,
  COUNT(DISTINCT acb.id) as accommodation_bookings,
  SUM(ab.total_price + mb.total_price + tb.total_price + acb.total_price) as total_spent
FROM users u
LEFT JOIN afcon_bookings ab ON u.id = ab.user_id
LEFT JOIN missworld_bookings mb ON u.id = mb.user_id
LEFT JOIN tour_bookings tb ON u.id = tb.user_id
LEFT JOIN accommodation_bookings acb ON u.id = acb.user_id
GROUP BY u.id, u.email;

-- View for trending attractions
CREATE OR REPLACE VIEW trending_attractions AS
SELECT 
  a.id,
  a.name,
  a.country_id,
  COUNT(DISTINCT tb.id) as booking_count,
  AVG(tr.rating) as avg_rating
FROM attractions a
LEFT JOIN tours t ON a.id = t.start_city_id OR a.id = t.end_city_id
LEFT JOIN tour_bookings tb ON t.id = tb.tour_id
LEFT JOIN tour_reviews tr ON t.id = tr.tour_id
WHERE a.created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)
GROUP BY a.id, a.name, a.country_id
ORDER BY booking_count DESC;

-- ============================================================================
-- INITIAL DATA INSERTS
-- ============================================================================

-- Insert countries
INSERT IGNORE INTO countries (code, name, flag_emoji, capital, currency, timezone) VALUES
('TZ', 'Tanzania', '🇹🇿', 'Dar es Salaam', 'TZS', 'Africa/Dar_es_Salaam'),
('KE', 'Kenya', '🇰🇪', 'Nairobi', 'KES', 'Africa/Nairobi'),
('UG', 'Uganda', '🇺🇬', 'Kampala', 'UGX', 'Africa/Kampala');

-- Insert user roles
INSERT IGNORE INTO roles (name, description, is_system_role) VALUES
('Tourist', 'Regular tourist user', TRUE),
('Football_Fan', 'AFCON football fan', TRUE),
('Investor', 'Investment user', TRUE),
('Hotel_Owner', 'Hotel/Accommodation owner', TRUE),
('Restaurant_Owner', 'Restaurant owner', TRUE),
('Tour_Operator', 'Tour operator', TRUE),
('Airline_Partner', 'Airline partner', TRUE),
('Insurance_Partner', 'Insurance partner', TRUE),
('Sponsor', 'Event sponsor', TRUE),
('Content_Creator', 'Content creator', TRUE),
('Administrator', 'Platform administrator', TRUE),
('Super_Administrator', 'System super administrator', TRUE);

-- Insert permissions
INSERT IGNORE INTO permissions (name, description, category) VALUES
('view_bookings', 'View user bookings', 'Booking'),
('create_booking', 'Create new booking', 'Booking'),
('update_booking', 'Update booking', 'Booking'),
('delete_booking', 'Delete booking', 'Booking'),
('manage_users', 'Manage platform users', 'User'),
('manage_content', 'Manage content', 'Content'),
('view_analytics', 'View analytics', 'Analytics'),
('manage_payments', 'Manage payments', 'Finance'),
('manage_listings', 'Manage listings', 'Listings'),
('access_admin', 'Access admin panel', 'Admin'),
('manage_roles', 'Manage user roles', 'Admin'),
('view_reports', 'View reports', 'Reports');

-- Insert investment categories
INSERT IGNORE INTO investment_categories (name, description) VALUES
('Tourism Investments', 'Hotel and tourism infrastructure'),
('Real Estate', 'Property and land development'),
('Agriculture', 'Agricultural and agribusiness ventures'),
('Mining', 'Mining and mineral extraction'),
('Renewable Energy', 'Solar, wind, and renewable energy'),
('Technology Startups', 'Tech and digital innovations');

-- Insert loyalty programs
INSERT IGNORE INTO loyalty_programs (name, description) VALUES
('Royal Rewards', 'Main loyalty program for all bookings');

-- ============================================================================
-- SET PERFORMANCE PARAMETERS
-- ============================================================================

SET GLOBAL max_connections = 5000;
SET GLOBAL wait_timeout = 28800;
SET GLOBAL innodb_buffer_pool_size = '4G';
SET GLOBAL innodb_log_file_size = '512M';

-- End of schema file
