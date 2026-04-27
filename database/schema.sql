--creates the database used by appli. inv. app
CREATE DATABASE IF NOT EXISTS household_inventory_db;
USE household_inventory_db;

CREATE TABLE IF NOT EXISTS users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  first_name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  address VARCHAR(120) NOT NULL,
  mobile VARCHAR(20) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  eircode VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS appliances (
  appliance_id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  appliance_type VARCHAR(40) NOT NULL,
  brand VARCHAR(50) NOT NULL,
  model_number VARCHAR(30) NOT NULL,
  serial_number VARCHAR(40) NOT NULL UNIQUE,
  purchase_date DATE NOT NULL,
  warranty_expiration_date DATE NOT NULL,
  cost DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  --foreign key creates the one to many realion
  FOREIGN KEY (user_id) REFERENCES users(user_id)
);