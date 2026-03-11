-- ===========================================
-- Budgeting AI — PostgreSQL Init Script
-- ===========================================
-- This runs automatically on first container start.
-- It enables required extensions for the app.

-- Enable UUID generation (used by gen_random_uuid() in schema)
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
