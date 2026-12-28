# 01 — Neon PostgreSQL Schema, Media SEO & Backend APIs

## 1. Environment Variables
- `DATABASE_URL` — Neon PostgreSQL connection string (`@neondatabase/serverless` or `pg` with SSL)
- `ADMIN_PASSWORD` / auth secret — Protects `/admin` and `/api/admin/*` routes
- `NEXT_PUBLIC_MAINTENANCE_MODE` — `"true"` | `"false"`
- `LLM_API_KEY` — API key for the 24/7 AI Chat Assistant (`/api/chat`)
- `MEDIA_STORAGE_URL` / storage credentials — Object/CDN bucket for optimized images and walkthrough videos (2 GB total budget)

---

## 2. Neon PostgreSQL Schema

```sql
CREATE TYPE listing_type AS ENUM ('sale', 'rent');
CREATE TYPE property_status AS ENUM ('AVAILABLE', 'UNDER_OFFER', 'SOLD', 'RENTED');
CREATE TYPE media_kind AS ENUM ('image', 'video');

CREATE TABLE properties (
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
  -- Page-level SEO overrides --
  seo_title TEXT,
  seo_description TEXT,
  seo_keywords TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE property_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  media_type media_kind NOT NULL,
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  -- Mandatory SEO fields for every uploaded image or video --
  alt_text TEXT NOT NULL,          -- Descriptive accessibility & image search label (e.g., "4-bedroom standalone house with garden in Runda, Nairobi")
  seo_title TEXT NOT NULL,         -- Title attribute & Schema name
  seo_description TEXT NOT NULL,   -- Detailed visual/location description for search & AI indexing
  seo_keywords TEXT[] NOT NULL,    -- Location & property keywords (e.g., {'house for sale Runda', 'Runda Nairobi property'})
  width INT,
  height INT,
  file_size_bytes BIGINT NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  is_cover BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE property_amenities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  label TEXT NOT NULL
);

CREATE TABLE chat_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  visitor_token TEXT UNIQUE NOT NULL,
  saved_context JSONB NOT NULL DEFAULT '{}'::jsonb, -- Stores extracted preferences: location, budget, bedrooms, intent, timeline
  lead_captured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE client_leads (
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