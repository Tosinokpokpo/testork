-- PostgreSQL Setup Script for Genial College
-- Run this script with: psql -U postgres -f setup.sql

-- Create the database if it doesn't exist
CREATE DATABASE "Genial_college_db" 
  ENCODING 'UTF8'
  LC_COLLATE 'C'
  LC_CTYPE 'C';

-- Create the genial_college user if it doesn't exist
DO $$
BEGIN
  CREATE USER genial_college WITH PASSWORD '4321';
EXCEPTION WHEN duplicate_object THEN
  ALTER USER genial_college WITH PASSWORD '4321';
END
$$;

-- Grant privileges to genial_college user
GRANT ALL PRIVILEGES ON DATABASE "Genial_college_db" TO genial_college;

-- Connect to the new database and set up schema permissions
\c "Genial_college_db"

-- Grant schema privileges
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO genial_college;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO genial_college;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON FUNCTIONS TO genial_college;

-- Grant existing privileges
GRANT ALL ON SCHEMA public TO genial_college;

-- Success message
\echo 'Database setup completed successfully!'
\echo 'You can now use: postgresql://genial_college:4321@localhost:5432/Genial_college_db'
