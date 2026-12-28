import { neon, type NeonQueryFunction } from '@neondatabase/serverless';
import { SEED_PROPERTIES, SEED_PROPERTY_DEFINITIONS } from '@/db/seed-data';
import {
  assertMediaSeo,
  checkStorageBudget,
  type StorageBudgetStatus,
} from '@/lib/media-seo';
import type {
  BedroomOption,
  ChatMessage,
  ChatSavedContext,
  ChatSession,
  ClientLead,
  CreateLeadInput,
  CreatePropertyInput,
  FilterState,
  LeadSource,
  ListingType,
  MediaKind,
  Property,
  PropertyMedia,
  PropertyStatus,
  PropertyType,
  Region,
  TitleType,
  UpdatePropertyInput,
} from '@/types/property';

type SqlClient = NeonQueryFunction<false, false>;

let cachedSql: SqlClient | null = null;
let cachedDatabaseUrl: string | undefined;

function isUndefinedTableError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) return false;
  const err = error as {
    code?: string;
    message?: string;
    sourceError?: { code?: string };
    cause?: { code?: string };
  };
  return (
    err.code === '42P01' ||
    err.sourceError?.code === '42P01' ||
    err.cause?.code === '42P01' ||
    Boolean(err.message && /relation ".*" does not exist/i.test(err.message))
  );
}

async function withSchemaFallback<T>(
  operation: () => Promise<T>,
  fallback: () => T
): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    if (isUndefinedTableError(error)) {
      console.warn(
        'Neon database tables are not initialized yet (42P01); falling back to starter data until initialized.'
      );
      return fallback();
    }
    throw error;
  }
}

async function withAutoSchemaInit<T>(operation: () => Promise<T>): Promise<T> {
  try {
    return await operation();
  } catch (error) {
    if (isUndefinedTableError(error)) {
      await ensureDatabaseSchema();
      return await operation();
    }
    throw error;
  }
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

export function getSql(): SqlClient {
  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    throw new Error(
      'DATABASE_URL environment variable is not configured. Add your Neon PostgreSQL connection string to .env.local.'
    );
  }

  if (!cachedSql || cachedDatabaseUrl !== databaseUrl) {
    cachedSql = neon(databaseUrl);
    cachedDatabaseUrl = databaseUrl;
  }

  return cachedSql;
}

/**
 * Idempotent SQL statements aligned with .agents/01-data-and-backend.md.
 */
export const SCHEMA_STATEMENTS: string[] = [
  `CREATE EXTENSION IF NOT EXISTS pgcrypto`,
  `DO $$ BEGIN
    CREATE TYPE listing_type AS ENUM ('sale', 'rent');
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$`,
  `DO $$ BEGIN
    CREATE TYPE property_status AS ENUM ('AVAILABLE', 'UNDER_OFFER', 'SOLD', 'RENTED');
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$`,
  `DO $$ BEGIN
    CREATE TYPE media_kind AS ENUM ('image', 'video');
  EXCEPTION
    WHEN duplicate_object THEN NULL;
  END $$`,
  `CREATE TABLE IF NOT EXISTS properties (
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
    bedrooms TEXT NOT NULL,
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
  )`,
  `CREATE TABLE IF NOT EXISTS property_media (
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
  )`,
  `CREATE TABLE IF NOT EXISTS property_amenities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    label TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS chat_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    visitor_token TEXT UNIQUE NOT NULL,
    saved_context JSONB NOT NULL DEFAULT '{}'::jsonb,
    lead_captured BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID NOT NULL REFERENCES chat_sessions(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`,
  `CREATE TABLE IF NOT EXISTS client_leads (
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
  )`,
  `CREATE INDEX IF NOT EXISTS idx_properties_region_location ON properties (region, location)`,
  `CREATE INDEX IF NOT EXISTS idx_properties_listing_status ON properties (listing_type, status, is_featured)`,
  `CREATE INDEX IF NOT EXISTS idx_properties_price ON properties (price_kes)`,
  `CREATE INDEX IF NOT EXISTS idx_property_media_property_id ON property_media (property_id, sort_order)`,
  `CREATE INDEX IF NOT EXISTS idx_property_amenities_property_id ON property_amenities (property_id)`,
  `CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id ON chat_messages (session_id, created_at)`,
  `CREATE INDEX IF NOT EXISTS idx_client_leads_source_created ON client_leads (source, created_at DESC)`,
];

type DbRow = Record<string, unknown>;

function toIsoString(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'string') return value;
  return new Date().toISOString();
}

function toStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item));
  }
  return [];
}

function mapMediaRow(row: DbRow): PropertyMedia {
  return {
    id: String(row.id),
    propertyId: String(row.property_id),
    mediaType: row.media_type as MediaKind,
    url: String(row.url),
    thumbnailUrl: row.thumbnail_url ? String(row.thumbnail_url) : null,
    alt_text: String(row.alt_text),
    seo_title: String(row.seo_title),
    seo_description: String(row.seo_description),
    seo_keywords: toStringArray(row.seo_keywords),
    width: row.width !== null && row.width !== undefined ? Number(row.width) : null,
    height: row.height !== null && row.height !== undefined ? Number(row.height) : null,
    fileSizeBytes: Number(row.file_size_bytes ?? 0),
    sortOrder: Number(row.sort_order ?? 0),
    isCover: Boolean(row.is_cover),
    createdAt: toIsoString(row.created_at),
  };
}

function mapPropertyRow(
  row: DbRow,
  media: PropertyMedia[] = [],
  amenities: string[] = []
): Property {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    listingType: row.listing_type as ListingType,
    status: row.status as PropertyStatus,
    isFeatured: Boolean(row.is_featured),
    priceKes: Number(row.price_kes),
    region: row.region as Region,
    location: String(row.location),
    propertyType: row.property_type as PropertyType,
    bedrooms: row.bedrooms as BedroomOption,
    bathrooms: Number(row.bathrooms ?? 0),
    areaLabel: String(row.area_label),
    titleType: row.title_type as TitleType,
    yearBuilt:
      row.year_built !== null && row.year_built !== undefined
        ? Number(row.year_built)
        : null,
    serviceCharge: String(row.service_charge ?? 'None'),
    parkingSpaces: Number(row.parking_spaces ?? 0),
    availabilityDate: String(row.availability_date ?? 'Immediate'),
    overview: String(row.overview),
    surroundings: String(row.surroundings),
    seoTitle: row.seo_title ? String(row.seo_title) : null,
    seoDescription: row.seo_description ? String(row.seo_description) : null,
    seoKeywords: toStringArray(row.seo_keywords),
    amenities,
    media,
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

function mapLeadRow(row: DbRow): ClientLead {
  return {
    id: String(row.id),
    sessionId: row.session_id ? String(row.session_id) : null,
    propertyId: row.property_id ? String(row.property_id) : null,
    propertyTitle: row.property_title ? String(row.property_title) : null,
    propertySlug: row.property_slug ? String(row.property_slug) : null,
    source: row.source as LeadSource,
    fullName: String(row.full_name),
    phone: String(row.phone),
    email: row.email ? String(row.email) : null,
    intent: String(row.intent),
    preferredLocation: row.preferred_location ? String(row.preferred_location) : null,
    budgetRange: row.budget_range ? String(row.budget_range) : null,
    timeline: row.timeline ? String(row.timeline) : null,
    preferredDate: row.preferred_date
      ? row.preferred_date instanceof Date
        ? row.preferred_date.toISOString().slice(0, 10)
        : String(row.preferred_date)
      : null,
    preferredTime: row.preferred_time ? String(row.preferred_time) : null,
    viewingMode: row.viewing_mode ? String(row.viewing_mode) : null,
    unitCount:
      row.unit_count !== null && row.unit_count !== undefined
        ? Number(row.unit_count)
        : null,
    occupancyStatus: row.occupancy_status ? String(row.occupancy_status) : null,
    notes: row.notes ? String(row.notes) : null,
    createdAt: toIsoString(row.created_at),
  };
}

function mapChatSessionRow(row: DbRow, messages?: ChatMessage[]): ChatSession {
  return {
    id: String(row.id),
    visitorToken: String(row.visitor_token),
    savedContext: (row.saved_context as ChatSavedContext) ?? {},
    leadCaptured: Boolean(row.lead_captured),
    messages,
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

function mapChatMessageRow(row: DbRow): ChatMessage {
  return {
    id: String(row.id),
    sessionId: String(row.session_id),
    role: row.role as ChatMessage['role'],
    content: String(row.content),
    createdAt: toIsoString(row.created_at),
  };
}

/**
 * Ensures all Neon PostgreSQL tables, enums, and indexes exist.
 */
export async function ensureDatabaseSchema(): Promise<void> {
  const sql = getSql();
  for (const statement of SCHEMA_STATEMENTS) {
    await sql.query(statement);
  }
}

/**
 * Seeds sample Nairobi & Kiambu listings idempotently (keyed by unique slug).
 */
export async function seedInitialProperties(): Promise<{
  inserted: number;
  skipped: number;
}> {
  const sql = getSql();
  await ensureDatabaseSchema();

  let inserted = 0;
  let skipped = 0;

  for (const item of SEED_PROPERTY_DEFINITIONS) {
    const existing = await sql.query(
      'SELECT id FROM properties WHERE slug = $1 LIMIT 1',
      [item.slug]
    );

    if (existing.length > 0) {
      skipped += 1;
      continue;
    }

    await createProperty(item);
    inserted += 1;
  }

  return { inserted, skipped };
}

async function hydratePropertyRows(rows: DbRow[]): Promise<Property[]> {
  if (rows.length === 0) return [];
  const sql = getSql();
  const propertyIds = rows.map((row) => String(row.id));

  const [mediaRows, amenityRows] = await Promise.all([
    sql.query(
      `SELECT * FROM property_media
       WHERE property_id = ANY($1::uuid[])
       ORDER BY is_cover DESC, sort_order ASC, created_at ASC`,
      [propertyIds]
    ),
    sql.query(
      `SELECT property_id, label FROM property_amenities
       WHERE property_id = ANY($1::uuid[])
       ORDER BY id ASC`,
      [propertyIds]
    ),
  ]);

  const mediaByProperty = new Map<string, PropertyMedia[]>();
  for (const row of mediaRows as DbRow[]) {
    const propertyId = String(row.property_id);
    const list = mediaByProperty.get(propertyId) ?? [];
    list.push(mapMediaRow(row));
    mediaByProperty.set(propertyId, list);
  }

  const amenitiesByProperty = new Map<string, string[]>();
  for (const row of amenityRows as DbRow[]) {
    const propertyId = String(row.property_id);
    const list = amenitiesByProperty.get(propertyId) ?? [];
    list.push(String(row.label));
    amenitiesByProperty.set(propertyId, list);
  }

  return rows.map((row) => {
    const id = String(row.id);
    return mapPropertyRow(
      row,
      mediaByProperty.get(id) ?? [],
      amenitiesByProperty.get(id) ?? []
    );
  });
}

function applyInMemoryFilters(
  properties: Property[],
  filters: FilterState = {}
): Property[] {
  let result = [...properties];

  if (filters.region && filters.region !== 'ALL') {
    result = result.filter((p) => p.region === filters.region);
  }
  if (filters.location && filters.location !== 'ALL') {
    const target = filters.location.toLowerCase();
    result = result.filter((p) => p.location.toLowerCase() === target);
  }
  if (filters.listingType && filters.listingType !== 'ALL') {
    result = result.filter((p) => p.listingType === filters.listingType);
  }
  if (filters.propertyType && filters.propertyType !== 'ALL') {
    result = result.filter((p) => p.propertyType === filters.propertyType);
  }
  if (filters.bedrooms && filters.bedrooms !== 'ALL') {
    result = result.filter((p) => p.bedrooms === filters.bedrooms);
  }
  if (filters.status && filters.status !== 'ALL') {
    result = result.filter((p) => p.status === filters.status);
  }
  if (filters.featuredOnly) {
    result = result.filter((p) => p.isFeatured);
  }
  if (typeof filters.minPriceKes === 'number') {
    result = result.filter((p) => p.priceKes >= filters.minPriceKes!);
  }
  if (typeof filters.maxPriceKes === 'number') {
    result = result.filter((p) => p.priceKes <= filters.maxPriceKes!);
  }
  if (filters.amenities && filters.amenities.length > 0) {
    const required = filters.amenities.map((a) => a.toLowerCase());
    result = result.filter((p) => {
      const owned = p.amenities.map((a) => a.toLowerCase());
      return required.every((req) => owned.some((item) => item.includes(req)));
    });
  }
  if (filters.search?.trim()) {
    const term = filters.search.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.location.toLowerCase().includes(term) ||
        p.region.toLowerCase().includes(term) ||
        p.propertyType.toLowerCase().includes(term) ||
        p.overview.toLowerCase().includes(term)
    );
  }

  switch (filters.sortBy) {
    case 'price_asc':
      result.sort((a, b) => a.priceKes - b.priceKes);
      break;
    case 'price_desc':
      result.sort((a, b) => b.priceKes - a.priceKes);
      break;
    case 'newest':
    default:
      result.sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
  }

  return result;
}

export async function getProperties(filters: FilterState = {}): Promise<Property[]> {
  if (!isDatabaseConfigured()) {
    return applyInMemoryFilters(SEED_PROPERTIES, filters);
  }

  const sql = getSql();
  const conditions: string[] = [];
  const params: unknown[] = [];

  const addParam = (value: unknown) => {
    params.push(value);
    return `$${params.length}`;
  };

  if (filters.region && filters.region !== 'ALL') {
    conditions.push(`p.region = ${addParam(filters.region)}`);
  }
  if (filters.location && filters.location !== 'ALL') {
    conditions.push(`LOWER(p.location) = LOWER(${addParam(filters.location)})`);
  }
  if (filters.listingType && filters.listingType !== 'ALL') {
    conditions.push(`p.listing_type = ${addParam(filters.listingType)}::listing_type`);
  }
  if (filters.propertyType && filters.propertyType !== 'ALL') {
    conditions.push(`p.property_type = ${addParam(filters.propertyType)}`);
  }
  if (filters.bedrooms && filters.bedrooms !== 'ALL') {
    conditions.push(`p.bedrooms = ${addParam(filters.bedrooms)}`);
  }
  if (filters.status && filters.status !== 'ALL') {
    conditions.push(`p.status = ${addParam(filters.status)}::property_status`);
  }
  if (filters.featuredOnly) {
    conditions.push(`p.is_featured = TRUE`);
  }
  if (typeof filters.minPriceKes === 'number') {
    conditions.push(`p.price_kes >= ${addParam(filters.minPriceKes)}`);
  }
  if (typeof filters.maxPriceKes === 'number') {
    conditions.push(`p.price_kes <= ${addParam(filters.maxPriceKes)}`);
  }
  if (filters.search?.trim()) {
    const pattern = `%${filters.search.trim()}%`;
    const pRef = addParam(pattern);
    conditions.push(
      `(p.title ILIKE ${pRef} OR p.location ILIKE ${pRef} OR p.region ILIKE ${pRef} OR p.property_type ILIKE ${pRef} OR p.overview ILIKE ${pRef})`
    );
  }
  if (filters.amenities && filters.amenities.length > 0) {
    for (const amenity of filters.amenities) {
      const aRef = addParam(`%${amenity}%`);
      conditions.push(
        `EXISTS (SELECT 1 FROM property_amenities pa WHERE pa.property_id = p.id AND pa.label ILIKE ${aRef})`
      );
    }
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

  let orderClause = 'ORDER BY p.created_at DESC';
  if (filters.sortBy === 'price_asc') {
    orderClause = 'ORDER BY p.price_kes ASC';
  } else if (filters.sortBy === 'price_desc') {
    orderClause = 'ORDER BY p.price_kes DESC';
  }

  return withSchemaFallback(
    async () => {
      const rows = (await sql.query(
        `SELECT p.* FROM properties p ${whereClause} ${orderClause}`,
        params
      )) as DbRow[];

      return hydratePropertyRows(rows);
    },
    () => applyInMemoryFilters(SEED_PROPERTIES, filters)
  );
}

export async function getFeaturedProperties(limit = 4): Promise<Property[]> {
  const featured = await getProperties({ featuredOnly: true, sortBy: 'newest' });
  return featured.slice(0, limit);
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  if (!isDatabaseConfigured()) {
    return SEED_PROPERTIES.find((p) => p.slug === slug) ?? null;
  }

  const sql = getSql();
  return withSchemaFallback(
    async () => {
      const rows = (await sql.query(
        'SELECT * FROM properties WHERE slug = $1 LIMIT 1',
        [slug]
      )) as DbRow[];

      if (rows.length === 0) return null;
      const hydrated = await hydratePropertyRows(rows);
      return hydrated[0] ?? null;
    },
    () => SEED_PROPERTIES.find((p) => p.slug === slug) ?? null
  );
}

export async function getPropertyById(id: string): Promise<Property | null> {
  if (!isDatabaseConfigured()) {
    return SEED_PROPERTIES.find((p) => p.id === id) ?? null;
  }

  const sql = getSql();
  return withSchemaFallback(
    async () => {
      const rows = (await sql.query(
        'SELECT * FROM properties WHERE id = $1::uuid LIMIT 1',
        [id]
      )) as DbRow[];

      if (rows.length === 0) return null;
      const hydrated = await hydratePropertyRows(rows);
      return hydrated[0] ?? null;
    },
    () => SEED_PROPERTIES.find((p) => p.id === id) ?? null
  );
}

export async function getPropertiesBySlugsOrIds(keys: string[]): Promise<Property[]> {
  if (keys.length === 0) return [];
  if (!isDatabaseConfigured()) {
    return SEED_PROPERTIES.filter(
      (p) => keys.includes(p.slug) || keys.includes(p.id)
    );
  }

  const sql = getSql();
  return withSchemaFallback(
    async () => {
      const rows = (await sql.query(
        `SELECT * FROM properties
         WHERE slug = ANY($1::text[]) OR id::text = ANY($1::text[])`,
        [keys]
      )) as DbRow[];

      return hydratePropertyRows(rows);
    },
    () =>
      SEED_PROPERTIES.filter((p) => keys.includes(p.slug) || keys.includes(p.id))
  );
}

export async function getTotalMediaStorageBytes(): Promise<number> {
  if (!isDatabaseConfigured()) {
    return SEED_PROPERTIES.reduce(
      (acc, property) =>
        acc + property.media.reduce((mAcc, item) => mAcc + item.fileSizeBytes, 0),
      0
    );
  }

  const sql = getSql();
  return withSchemaFallback(
    async () => {
      const rows = (await sql.query(
        'SELECT COALESCE(SUM(file_size_bytes), 0) AS total_bytes FROM property_media'
      )) as DbRow[];
      return Number(rows[0]?.total_bytes ?? 0);
    },
    () => 0
  );
}

export async function getMediaStorageBudgetStatus(
  incomingBytes = 0
): Promise<StorageBudgetStatus> {
  const usedBytes = await getTotalMediaStorageBytes();
  return checkStorageBudget(usedBytes, incomingBytes);
}

export async function createProperty(input: CreatePropertyInput): Promise<Property> {
  const sql = getSql();

  const validatedMedia = (input.media ?? []).map((item, idx) => {
    const seo = assertMediaSeo(item);
    return {
      ...item,
      ...seo,
      sortOrder: item.sortOrder ?? idx,
      isCover: item.isCover ?? idx === 0,
      fileSizeBytes: Math.max(0, Math.round(item.fileSizeBytes ?? 0)),
    };
  });

  const incomingBytes = validatedMedia.reduce((sum, m) => sum + m.fileSizeBytes, 0);
  const budget = await getMediaStorageBudgetStatus(incomingBytes);
  if (!budget.allowed) {
    throw new Error(
      `Storage budget exceeded (${budget.formattedUsed} used of ${budget.formattedBudget}). Optimize media before saving.`
    );
  }

  const insertedRows = (await sql.query(
    `INSERT INTO properties (
      slug, title, listing_type, status, is_featured, price_kes,
      region, location, property_type, bedrooms, bathrooms, area_label,
      title_type, year_built, service_charge, parking_spaces, availability_date,
      overview, surroundings, seo_title, seo_description, seo_keywords
    ) VALUES (
      $1, $2, $3::listing_type, $4::property_status, $5, $6,
      $7, $8, $9, $10, $11, $12,
      $13, $14, $15, $16, $17,
      $18, $19, $20, $21, $22::text[]
    )
    RETURNING *`,
    [
      input.slug,
      input.title,
      input.listingType,
      input.status ?? 'AVAILABLE',
      Boolean(input.isFeatured),
      Math.round(input.priceKes),
      input.region,
      input.location,
      input.propertyType,
      input.bedrooms,
      Math.round(input.bathrooms),
      input.areaLabel,
      input.titleType,
      input.yearBuilt ?? null,
      input.serviceCharge ?? 'None',
      Math.round(input.parkingSpaces ?? 0),
      input.availabilityDate ?? 'Immediate',
      input.overview,
      input.surroundings,
      input.seoTitle ?? null,
      input.seoDescription ?? null,
      input.seoKeywords ?? [],
    ]
  )) as DbRow[];

  const propertyRow = insertedRows[0];
  const propertyId = String(propertyRow.id);

  for (const mediaItem of validatedMedia) {
    await sql.query(
      `INSERT INTO property_media (
        property_id, media_type, url, thumbnail_url,
        alt_text, seo_title, seo_description, seo_keywords,
        width, height, file_size_bytes, sort_order, is_cover
      ) VALUES (
        $1::uuid, $2::media_kind, $3, $4,
        $5, $6, $7, $8::text[],
        $9, $10, $11, $12, $13
      )`,
      [
        propertyId,
        mediaItem.mediaType,
        mediaItem.url,
        mediaItem.thumbnailUrl ?? null,
        mediaItem.alt_text,
        mediaItem.seo_title,
        mediaItem.seo_description,
        mediaItem.seo_keywords,
        mediaItem.width ?? null,
        mediaItem.height ?? null,
        mediaItem.fileSizeBytes,
        mediaItem.sortOrder,
        mediaItem.isCover,
      ]
    );
  }

  for (const label of input.amenities ?? []) {
    const cleanLabel = label.trim();
    if (!cleanLabel) continue;
    await sql.query(
      `INSERT INTO property_amenities (property_id, label) VALUES ($1::uuid, $2)`,
      [propertyId, cleanLabel]
    );
  }

  const created = await getPropertyById(propertyId);
  if (!created) {
    throw new Error('Failed to load newly created property.');
  }
  return created;
}

export async function updateProperty(
  id: string,
  input: UpdatePropertyInput
): Promise<Property | null> {
  const sql = getSql();
  const existing = await getPropertyById(id);
  if (!existing) return null;

  const setClauses: string[] = [];
  const params: unknown[] = [];

  const pushUpdate = (column: string, value: unknown, cast = '') => {
    params.push(value);
    setClauses.push(`${column} = $${params.length}${cast}`);
  };

  if (input.slug !== undefined) pushUpdate('slug', input.slug);
  if (input.title !== undefined) pushUpdate('title', input.title);
  if (input.listingType !== undefined)
    pushUpdate('listing_type', input.listingType, '::listing_type');
  if (input.status !== undefined)
    pushUpdate('status', input.status, '::property_status');
  if (input.isFeatured !== undefined) pushUpdate('is_featured', input.isFeatured);
  if (input.priceKes !== undefined) pushUpdate('price_kes', Math.round(input.priceKes));
  if (input.region !== undefined) pushUpdate('region', input.region);
  if (input.location !== undefined) pushUpdate('location', input.location);
  if (input.propertyType !== undefined) pushUpdate('property_type', input.propertyType);
  if (input.bedrooms !== undefined) pushUpdate('bedrooms', input.bedrooms);
  if (input.bathrooms !== undefined) pushUpdate('bathrooms', Math.round(input.bathrooms));
  if (input.areaLabel !== undefined) pushUpdate('area_label', input.areaLabel);
  if (input.titleType !== undefined) pushUpdate('title_type', input.titleType);
  if (input.yearBuilt !== undefined) pushUpdate('year_built', input.yearBuilt);
  if (input.serviceCharge !== undefined) pushUpdate('service_charge', input.serviceCharge);
  if (input.parkingSpaces !== undefined)
    pushUpdate('parking_spaces', Math.round(input.parkingSpaces));
  if (input.availabilityDate !== undefined)
    pushUpdate('availability_date', input.availabilityDate);
  if (input.overview !== undefined) pushUpdate('overview', input.overview);
  if (input.surroundings !== undefined) pushUpdate('surroundings', input.surroundings);
  if (input.seoTitle !== undefined) pushUpdate('seo_title', input.seoTitle);
  if (input.seoDescription !== undefined)
    pushUpdate('seo_description', input.seoDescription);
  if (input.seoKeywords !== undefined)
    pushUpdate('seo_keywords', input.seoKeywords, '::text[]');

  if (setClauses.length > 0) {
    setClauses.push('updated_at = NOW()');
    params.push(id);
    await sql.query(
      `UPDATE properties SET ${setClauses.join(', ')} WHERE id = $${params.length}::uuid`,
      params
    );
  }

  if (input.media !== undefined) {
    const validatedMedia = input.media.map((item, idx) => {
      const seo = assertMediaSeo(item);
      return {
        ...item,
        ...seo,
        sortOrder: item.sortOrder ?? idx,
        isCover: item.isCover ?? idx === 0,
        fileSizeBytes: Math.max(0, Math.round(item.fileSizeBytes ?? 0)),
      };
    });

    const existingBytesForProperty = existing.media.reduce(
      (sum, m) => sum + m.fileSizeBytes,
      0
    );
    const incomingBytes = validatedMedia.reduce((sum, m) => sum + m.fileSizeBytes, 0);
    const totalUsed = await getTotalMediaStorageBytes();
    const projectedOtherBytes = Math.max(0, totalUsed - existingBytesForProperty);
    const budget = checkStorageBudget(projectedOtherBytes, incomingBytes);
    if (!budget.allowed) {
      throw new Error(
        `Storage budget exceeded (${budget.formattedUsed} used of ${budget.formattedBudget}). Optimize media before saving.`
      );
    }

    await sql.query('DELETE FROM property_media WHERE property_id = $1::uuid', [id]);
    for (const mediaItem of validatedMedia) {
      await sql.query(
        `INSERT INTO property_media (
          property_id, media_type, url, thumbnail_url,
          alt_text, seo_title, seo_description, seo_keywords,
          width, height, file_size_bytes, sort_order, is_cover
        ) VALUES (
          $1::uuid, $2::media_kind, $3, $4,
          $5, $6, $7, $8::text[],
          $9, $10, $11, $12, $13
        )`,
        [
          id,
          mediaItem.mediaType,
          mediaItem.url,
          mediaItem.thumbnailUrl ?? null,
          mediaItem.alt_text,
          mediaItem.seo_title,
          mediaItem.seo_description,
          mediaItem.seo_keywords,
          mediaItem.width ?? null,
          mediaItem.height ?? null,
          mediaItem.fileSizeBytes,
          mediaItem.sortOrder,
          mediaItem.isCover,
        ]
      );
    }
  }

  if (input.amenities !== undefined) {
    await sql.query('DELETE FROM property_amenities WHERE property_id = $1::uuid', [id]);
    for (const label of input.amenities) {
      const cleanLabel = label.trim();
      if (!cleanLabel) continue;
      await sql.query(
        'INSERT INTO property_amenities (property_id, label) VALUES ($1::uuid, $2)',
        [id, cleanLabel]
      );
    }
  }

  return getPropertyById(id);
}

export async function deleteProperty(id: string): Promise<boolean> {
  const sql = getSql();
  const rows = (await sql.query(
    'DELETE FROM properties WHERE id = $1::uuid RETURNING id',
    [id]
  )) as DbRow[];
  return rows.length > 0;
}

export async function getOrCreateChatSession(
  visitorToken: string
): Promise<ChatSession> {
  const sql = getSql();
  return withAutoSchemaInit(async () => {
    const rows = (await sql.query(
      `INSERT INTO chat_sessions (visitor_token)
       VALUES ($1)
       ON CONFLICT (visitor_token)
       DO UPDATE SET updated_at = NOW()
       RETURNING *`,
      [visitorToken]
    )) as DbRow[];

    const session = rows[0];
    const messageRows = (await sql.query(
      `SELECT * FROM chat_messages
       WHERE session_id = $1::uuid
       ORDER BY created_at ASC`,
      [String(session.id)]
    )) as DbRow[];

    return mapChatSessionRow(session, messageRows.map(mapChatMessageRow));
  });
}

export async function getChatSessionWithMessages(
  visitorToken: string
): Promise<ChatSession | null> {
  const sql = getSql();
  return withSchemaFallback(
    async () => {
      const rows = (await sql.query(
        'SELECT * FROM chat_sessions WHERE visitor_token = $1 LIMIT 1',
        [visitorToken]
      )) as DbRow[];

      if (rows.length === 0) return null;
      const session = rows[0];
      const messageRows = (await sql.query(
        `SELECT * FROM chat_messages
         WHERE session_id = $1::uuid
         ORDER BY created_at ASC`,
        [String(session.id)]
      )) as DbRow[];

      return mapChatSessionRow(session, messageRows.map(mapChatMessageRow));
    },
    () => null
  );
}

export async function updateChatSessionContext(
  sessionId: string,
  contextPatch: Partial<ChatSavedContext>,
  leadCaptured?: boolean
): Promise<ChatSession | null> {
  const sql = getSql();
  const rows = (await sql.query(
    `UPDATE chat_sessions
     SET
       saved_context = COALESCE(saved_context, '{}'::jsonb) || $2::jsonb,
       lead_captured = COALESCE($3, lead_captured),
       updated_at = NOW()
     WHERE id = $1::uuid
     RETURNING *`,
    [sessionId, JSON.stringify(contextPatch), leadCaptured ?? null]
  )) as DbRow[];

  if (rows.length === 0) return null;
  return mapChatSessionRow(rows[0]);
}

export async function appendChatMessage(
  sessionId: string,
  role: ChatMessage['role'],
  content: string
): Promise<ChatMessage> {
  const sql = getSql();
  const rows = (await sql.query(
    `INSERT INTO chat_messages (session_id, role, content)
     VALUES ($1::uuid, $2, $3)
     RETURNING *`,
    [sessionId, role, content]
  )) as DbRow[];

  await sql.query(
    'UPDATE chat_sessions SET updated_at = NOW() WHERE id = $1::uuid',
    [sessionId]
  );

  return mapChatMessageRow(rows[0]);
}

export async function createClientLead(
  input: CreateLeadInput
): Promise<ClientLead> {
  const sql = getSql();
  return withAutoSchemaInit(async () => {
    let validPropertyId = input.propertyId ?? null;
    if (validPropertyId) {
      const existingProp = (await sql.query(
        'SELECT id FROM properties WHERE id = $1::uuid LIMIT 1',
        [validPropertyId]
      )) as DbRow[];
      if (existingProp.length === 0) {
        validPropertyId = null;
      }
    }

    const rows = (await sql.query(
      `INSERT INTO client_leads (
        session_id, property_id, source, full_name, phone, email,
        intent, preferred_location, budget_range, timeline,
        preferred_date, preferred_time, viewing_mode,
        unit_count, occupancy_status, notes
      ) VALUES (
        $1::uuid, $2::uuid, $3, $4, $5, $6,
        $7, $8, $9, $10,
        $11::date, $12, $13,
        $14, $15, $16
      )
      RETURNING *`,
      [
        input.sessionId ?? null,
        validPropertyId,
        input.source,
        input.fullName,
        input.phone,
        input.email ?? null,
        input.intent,
        input.preferredLocation ?? null,
        input.budgetRange ?? null,
        input.timeline ?? null,
        input.preferredDate ?? null,
        input.preferredTime ?? null,
        input.viewingMode ?? null,
        input.unitCount ?? null,
        input.occupancyStatus ?? null,
        input.notes ?? null,
      ]
    )) as DbRow[];

    return mapLeadRow(rows[0]);
  });
}

export async function getClientLeads(source?: LeadSource): Promise<ClientLead[]> {
  const sql = getSql();
  const params: unknown[] = [];
  let whereClause = '';
  if (source) {
    params.push(source);
    whereClause = 'WHERE l.source = $1';
  }

  return withSchemaFallback(
    async () => {
      const rows = (await sql.query(
        `SELECT l.*, p.title AS property_title, p.slug AS property_slug
         FROM client_leads l
         LEFT JOIN properties p ON p.id = l.property_id
         ${whereClause}
         ORDER BY l.created_at DESC`,
        params
      )) as DbRow[];

      return rows.map(mapLeadRow);
    },
    () => []
  );
}
