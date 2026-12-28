-- Apogee Realty Homes — Neon PostgreSQL Initial Schema
-- Idempotent migration script covering properties, media SEO, amenities, AI chat memory, and client leads.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

DO $$ BEGIN
  CREATE TYPE listing_type AS ENUM ('sale', 'rent');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE property_status AS ENUM ('AVAILABLE', 'UNDER_OFFER', 'SOLD', 'RENTED');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE media_kind AS ENUM ('image', 'video');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  listing_type listing_type NOT NULL,
  status property_status NOT NULL DEFAULT 'AVAILABLE',
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  price_kes BIGINT NOT NULL,
  region TEXT NOT NULL CHECK (region IN ('Nairobi', 'Kiambu')),
  location TEXT NOT NULL,
  property_type TEXT NOT NULL CHECK (
    property_type IN ('Apartment', 'Townhouse', 'Standalone Home', 'Land', 'Commercial')
  ),
  bedrooms TEXT NOT NULL, -- 'Studio' | '1' | '2' | '3' | '4' | '5+' | 'N/A'
  bathrooms INT NOT NULL DEFAULT 0,
  area_label TEXT NOT NULL,
  title_type TEXT NOT NULL CHECK (title_type IN ('Freehold', 'Leasehold')),
  year_built INT,
  service_charge TEXT NOT NULL DEFAULT 'None',
  parking_spaces INT NOT NULL DEFAULT 0,
  availability_date TEXT NOT NULL DEFAULT 'Immediate',
  overview TEXT NOT NULL,
  surroundings TEXT NOT NULL,
  seo_title TEXT,
  seo_description TEXT,
  seo_keywords TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS property_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  media_type media_kind NOT NULL,
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  alt_text TEXT NOT NULL,
  seo_title TEXT NOT NULL,
  seo_description TEXT NOT NULL,
  seo_keywords TEXT[] NOT NULL,
  width INT,
  height INT,
  file_size_bytes BIGINT NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  is_cover BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS property_amenities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  label TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_token TEXT UNIQUE NOT NULL,
  saved_context JSONB NOT NULL DEFAULT '{}'::jsonb,
  lead_captured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS client_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID REFERENCES chat_sessions(id) ON DELETE SET NULL,
  property_id UUID REFERENCES properties(id) ON DELETE SET NULL,
  source TEXT NOT NULL CHECK (
    source IN ('chat_agent', 'viewing_form', 'management_form', 'consultation_form', 'contact_form')
  ),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  intent TEXT NOT NULL,
  preferred_location TEXT,
  budget_range TEXT,
  timeline TEXT,
  preferred_date DATE,
  preferred_time TEXT,
  viewing_mode TEXT,
  unit_count INT,
  occupancy_status TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_properties_region_location ON properties (region, location);
CREATE INDEX IF NOT EXISTS idx_properties_listing_status ON properties (listing_type, status, is_featured);
CREATE INDEX IF NOT EXISTS idx_properties_price ON properties (price_kes);
CREATE INDEX IF NOT EXISTS idx_property_media_property_id ON property_media (property_id, sort_order);
CREATE INDEX IF NOT EXISTS idx_property_amenities_property_id ON property_amenities (property_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id ON chat_messages (session_id, created_at);
CREATE INDEX IF NOT EXISTS idx_client_leads_source_created ON client_leads (source, created_at DESC);
