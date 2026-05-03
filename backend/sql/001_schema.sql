-- Complaint Registration System — schema
-- Derived from raw pool.query() calls in backend/controllers/*.js
-- Re-runnable: every CREATE uses IF NOT EXISTS.

BEGIN;

CREATE TABLE IF NOT EXISTS roles (
    role_id     SERIAL PRIMARY KEY,
    name        VARCHAR(50)  NOT NULL UNIQUE,
    description VARCHAR(255)
);

CREATE TABLE IF NOT EXISTS users (
    user_id       SERIAL PRIMARY KEY,
    first_name    VARCHAR(100) NOT NULL,
    last_name     VARCHAR(100),
    email_id      VARCHAR(255) NOT NULL UNIQUE,
    password      VARCHAR(255) NOT NULL,
    role_id       INTEGER      NOT NULL REFERENCES roles(role_id),
    country       VARCHAR(100),
    state         VARCHAR(100),
    city          VARCHAR(100),
    phone_no      VARCHAR(20),
    profile_image TEXT,
    access_token  TEXT,
    refresh_token TEXT,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS states (
    state_id   SERIAL PRIMARY KEY,
    state_name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS cities (
    city_id   SERIAL PRIMARY KEY,
    state_id  INTEGER      NOT NULL REFERENCES states(state_id) ON DELETE CASCADE,
    city_name VARCHAR(100) NOT NULL,
    UNIQUE (state_id, city_name)
);

CREATE TABLE IF NOT EXISTS complaint_main_types (
    id   SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS complaint_sub_types (
    id           SERIAL PRIMARY KEY,
    main_type_id INTEGER      NOT NULL REFERENCES complaint_main_types(id) ON DELETE CASCADE,
    name         VARCHAR(100) NOT NULL,
    UNIQUE (main_type_id, name)
);

CREATE TABLE IF NOT EXISTS complaints (
    complaint_id  SERIAL PRIMARY KEY,
    user_id       INTEGER     NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    main_type_id  INTEGER     NOT NULL REFERENCES complaint_main_types(id),
    sub_type_id   INTEGER              REFERENCES complaint_sub_types(id),
    main_type     VARCHAR(100),
    sub_type      VARCHAR(100),
    description   TEXT,
    status        VARCHAR(30) NOT NULL DEFAULT 'pending',
    date          DATE,
    address       TEXT,
    victim_name   VARCHAR(150),
    victim_age    INTEGER,
    victim_gender VARCHAR(20),
    state_id      INTEGER REFERENCES states(state_id),
    city_id       INTEGER REFERENCES cities(city_id),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email          ON users(email_id);
CREATE INDEX IF NOT EXISTS idx_users_role           ON users(role_id);
CREATE INDEX IF NOT EXISTS idx_cities_state         ON cities(state_id);
CREATE INDEX IF NOT EXISTS idx_subtypes_main        ON complaint_sub_types(main_type_id);
CREATE INDEX IF NOT EXISTS idx_complaints_user      ON complaints(user_id);
CREATE INDEX IF NOT EXISTS idx_complaints_main_type ON complaints(main_type_id);

COMMIT;
