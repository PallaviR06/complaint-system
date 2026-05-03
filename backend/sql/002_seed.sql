-- Complaint Registration System — seed data
-- Re-runnable: every INSERT uses ON CONFLICT DO NOTHING.
-- Hardcoded role_id (1=Officer, 2=User, 3=Admin) and main_type_id 7 ("Other")
-- are referenced in frontend/backend code, so we lock them in here.

BEGIN;

-- Roles: explicit IDs because frontend hardcodes 1/2/3
INSERT INTO roles (role_id, name, description) OVERRIDING SYSTEM VALUE VALUES
    (1, 'Officer', 'Reviews and resolves complaints'),
    (2, 'User',    'Citizen who files complaints'),
    (3, 'Admin',   'Manages officers and system settings')
ON CONFLICT (role_id) DO NOTHING;

SELECT setval(pg_get_serial_sequence('roles', 'role_id'),
              GREATEST((SELECT MAX(role_id) FROM roles), 1));

-- States (Indian states; small set sufficient for dev)
INSERT INTO states (state_id, state_name) OVERRIDING SYSTEM VALUE VALUES
    (1, 'Gujarat'),
    (2, 'Maharashtra'),
    (3, 'Delhi'),
    (4, 'Karnataka'),
    (5, 'Tamil Nadu'),
    (6, 'Rajasthan')
ON CONFLICT (state_id) DO NOTHING;

SELECT setval(pg_get_serial_sequence('states', 'state_id'),
              GREATEST((SELECT MAX(state_id) FROM states), 1));

-- Cities, keyed off the state_ids above
INSERT INTO cities (state_id, city_name) VALUES
    (1, 'Ahmedabad'),
    (1, 'Surat'),
    (1, 'Vadodara'),
    (1, 'Rajkot'),
    (2, 'Mumbai'),
    (2, 'Pune'),
    (2, 'Nagpur'),
    (3, 'New Delhi'),
    (4, 'Bengaluru'),
    (4, 'Mysuru'),
    (5, 'Chennai'),
    (5, 'Coimbatore'),
    (6, 'Jaipur'),
    (6, 'Udaipur')
ON CONFLICT (state_id, city_name) DO NOTHING;

-- Complaint main types: explicit IDs (frontend special-cases id=7 as "Other")
INSERT INTO complaint_main_types (id, name) OVERRIDING SYSTEM VALUE VALUES
    (1, 'Water'),
    (2, 'Electricity'),
    (3, 'Road'),
    (4, 'Health'),
    (5, 'Sanitation'),
    (6, 'Education'),
    (7, 'Other')
ON CONFLICT (id) DO NOTHING;

SELECT setval(pg_get_serial_sequence('complaint_main_types', 'id'),
              GREATEST((SELECT MAX(id) FROM complaint_main_types), 1));

-- Sub types
INSERT INTO complaint_sub_types (main_type_id, name) VALUES
    (1, 'Leakage'),
    (1, 'Low Pressure'),
    (1, 'Contamination'),
    (2, 'Power Outage'),
    (2, 'Faulty Wiring'),
    (2, 'Street Light'),
    (3, 'Pothole'),
    (3, 'Damaged Road'),
    (3, 'Signal Not Working'),
    (4, 'Hospital Issue'),
    (4, 'Ambulance Delay'),
    (5, 'Garbage Collection'),
    (5, 'Drainage'),
    (6, 'School Infrastructure'),
    (6, 'Teacher Absence')
ON CONFLICT (main_type_id, name) DO NOTHING;

-- Seed users (passwords hashed with bcrypt rounds=10)
-- admin@cms.local / Admin@123    (role_id=3)
-- user@cms.local  / User@123     (role_id=2)
-- officer@cms.local / Officer@123 (role_id=1)
INSERT INTO users (first_name, last_name, email_id, password, role_id, country, state, city, phone_no) VALUES
    ('Admin',   'CMS', 'admin@cms.local',   '$2b$10$xX15c9s/0rUQvuziwpEpjuhZidZQDe2eFh6Er8S2fRVfQAqBqpnOi', 3, 'India', 'Gujarat',     'Ahmedabad', '9999999999'),
    ('Officer', 'CMS', 'officer@cms.local', '$2b$10$7w/0qNY17gGbNyuvQhsVGeiOfdQf8qZby1bRV8CO4BIXGsMTmb4u6', 1, 'India', 'Maharashtra', 'Mumbai',    '9888888888'),
    ('User',    'CMS', 'user@cms.local',    '$2b$10$SEKYNcoxzf3mi8kvzjyn6eJWXQw4ZWQ5ucC.seeEGFA/ScWwcbDSq', 2, 'India', 'Gujarat',     'Surat',     '9777777777')
ON CONFLICT (email_id) DO NOTHING;

COMMIT;
