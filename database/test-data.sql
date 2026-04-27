USE household_inventory_db;

INSERT INTO users (first_name, last_name, address, mobile, email, eircode)
VALUES ('Niklas', 'Philipp', '1 Main Street, Dublin', '0871234567', 'Niklas@test.ie', 'D02 AB12');

INSERT INTO appliances
(user_id, appliance_type, brand, model_number, serial_number, purchase_date, warranty_expiration_date, cost)
VALUES
(1, 'Fridge', 'Samsung', 'FR-1234', 'SN-1234-5678', '2025-01-10', '2027-01-10', 499.99);