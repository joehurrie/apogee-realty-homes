'use client';

import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { validateMediaSeo } from '@/lib/media-seo';
import {
  BEDROOM_OPTIONS,
  KIAMBU_LOCATIONS,
  NAIROBI_LOCATIONS,
  PROPERTY_STATUS_LABELS,
  PROPERTY_TYPES,
  type BedroomOption,
  type ListingType,
  type Property,
  type PropertyMediaInput,
  type PropertyStatus,
  type PropertyType,
  type Region,
  type TitleType,
} from '@/types/property';
import { AdminMediaUploader } from './AdminMediaUploader';

export interface AdminPropertyFormProps {
  initialProperty?: Property | null;
  onSaved: (property: Property) => void;
  onCancel: () => void;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function AdminPropertyForm({
  initialProperty,
  onSaved,
  onCancel,
}: AdminPropertyFormProps) {
  const isEditing = Boolean(initialProperty);

  const [title, setTitle] = useState(initialProperty?.title ?? '');
  const [slug, setSlug] = useState(initialProperty?.slug ?? '');
  const [slugEditedManually, setSlugEditedManually] = useState(isEditing);
  const [listingType, setListingType] = useState<ListingType>(
    initialProperty?.listingType ?? 'sale'
  );
  const [status, setStatus] = useState<PropertyStatus>(
    initialProperty?.status ?? 'AVAILABLE'
  );
  const [isFeatured, setIsFeatured] = useState(
    initialProperty?.isFeatured ?? false
  );
  const [priceKes, setPriceKes] = useState(
    initialProperty ? String(initialProperty.priceKes) : ''
  );
  const [region, setRegion] = useState<Region>(
    initialProperty?.region ?? 'Nairobi'
  );
  const [location, setLocation] = useState(
    initialProperty?.location ?? 'Kilimani'
  );
  const [propertyType, setPropertyType] = useState<PropertyType>(
    initialProperty?.propertyType ?? 'Apartment'
  );
  const [bedrooms, setBedrooms] = useState<BedroomOption>(
    initialProperty?.bedrooms ?? '3'
  );
  const [bathrooms, setBathrooms] = useState(
    initialProperty ? String(initialProperty.bathrooms) : '3'
  );
  const [areaLabel, setAreaLabel] = useState(
    initialProperty?.areaLabel ?? ''
  );
  const [titleType, setTitleType] = useState<TitleType>(
    initialProperty?.titleType ?? 'Leasehold'
  );
  const [yearBuilt, setYearBuilt] = useState(
    initialProperty?.yearBuilt ? String(initialProperty.yearBuilt) : ''
  );
  const [serviceCharge, setServiceCharge] = useState(
    initialProperty?.serviceCharge ?? 'None'
  );
  const [parkingSpaces, setParkingSpaces] = useState(
    initialProperty ? String(initialProperty.parkingSpaces) : '2'
  );
  const [availabilityDate, setAvailabilityDate] = useState(
    initialProperty?.availabilityDate ?? 'Immediate'
  );
  const [overview, setOverview] = useState(initialProperty?.overview ?? '');
  const [surroundings, setSurroundings] = useState(
    initialProperty?.surroundings ?? ''
  );
  const [amenitiesText, setAmenitiesText] = useState(
    initialProperty?.amenities.join(', ') ?? ''
  );
  const [seoTitle, setSeoTitle] = useState(initialProperty?.seoTitle ?? '');
  const [seoDescription, setSeoDescription] = useState(
    initialProperty?.seoDescription ?? ''
  );
  const [seoKeywordsText, setSeoKeywordsText] = useState(
    initialProperty?.seoKeywords.join(', ') ?? ''
  );
  const [media, setMedia] = useState<PropertyMediaInput[]>(
    initialProperty?.media.map((m) => ({
      mediaType: m.mediaType,
      url: m.url,
      thumbnailUrl: m.thumbnailUrl,
      alt_text: m.alt_text,
      seo_title: m.seo_title,
      seo_description: m.seo_description,
      seo_keywords: m.seo_keywords,
      width: m.width,
      height: m.height,
      fileSizeBytes: m.fileSizeBytes,
      sortOrder: m.sortOrder,
      isCover: m.isCover,
    })) ?? []
  );

  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!slugEditedManually) {
      setSlug(slugify(value));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (media.length === 0) {
      setError('Add at least one SEO-tagged image or walkthrough video before saving.');
      return;
    }

    for (let i = 0; i < media.length; i += 1) {
      const check = validateMediaSeo(media[i]);
      if (!check.valid) {
        const msg = Object.values(check.errors).join(' ');
        setError(`Media item #${i + 1}: ${msg}`);
        return;
      }
    }

    setSaving(true);
    try {
      const payload = {
        slug: slug.trim() || slugify(title),
        title: title.trim(),
        listingType,
        status,
        isFeatured,
        priceKes: Number(priceKes),
        region,
        location: location.trim(),
        propertyType,
        bedrooms,
        bathrooms: Number(bathrooms || 0),
        areaLabel: areaLabel.trim(),
        titleType,
        yearBuilt: yearBuilt.trim() ? Number(yearBuilt) : null,
        serviceCharge: serviceCharge.trim() || 'None',
        parkingSpaces: Number(parkingSpaces || 0),
        availabilityDate: availabilityDate.trim() || 'Immediate',
        overview: overview.trim(),
        surroundings: surroundings.trim(),
        amenities: amenitiesText
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        seoTitle: seoTitle.trim() || null,
        seoDescription: seoDescription.trim() || null,
        seoKeywords: seoKeywordsText
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        media,
      };

      const endpoint = initialProperty
        ? `/api/admin/properties/${initialProperty.id}`
        : '/api/admin/properties';
      const method = initialProperty ? 'PATCH' : 'POST';

      const response = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as {
        property?: Property;
        error?: string;
      };

      if (!response.ok || !data.property) {
        throw new Error(data.error || 'Failed to save listing.');
      }

      onSaved(data.property);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save listing.');
    } finally {
      setSaving(false);
    }
  };

  const suggestedLocations =
    region === 'Nairobi' ? NAIROBI_LOCATIONS : KIAMBU_LOCATIONS;

  return (
    <div className="border border-zinc-200 bg-white p-6 sm:p-8">
      <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
        <div>
          <h2 className="font-serif text-3xl font-light text-[#0a0a0a]">
            {isEditing ? `Edit: ${initialProperty?.title}` : 'Create New Listing'}
          </h2>
          <p className="mt-1 text-xs text-zinc-500">
            All fields persist to Neon PostgreSQL and immediately power catalog, search, and
            SEO schemas.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          aria-label="Close listing editor"
          className="border border-zinc-300 p-2 text-zinc-600 hover:border-[#0a0a0a] hover:text-[#0a0a0a]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-5 border border-red-800/30 bg-red-50 p-3.5 text-xs text-red-900"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2">
            <label
              htmlFor="prop-title"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Property Title *
            </label>
            <input
              id="prop-title"
              type="text"
              required
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g., 4-Bedroom Townhouse off Kiambu Road"
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
          </div>

          <div>
            <label
              htmlFor="prop-slug"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              URL Slug *
            </label>
            <input
              id="prop-slug"
              type="text"
              required
              value={slug}
              onChange={(e) => {
                setSlugEditedManually(true);
                setSlug(e.target.value);
              }}
              placeholder="4-bedroom-townhouse-kiambu-road"
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
          </div>

          <div>
            <label
              htmlFor="prop-listing-type"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Listing Type *
            </label>
            <select
              id="prop-listing-type"
              value={listingType}
              onChange={(e) => setListingType(e.target.value as ListingType)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            >
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="prop-status"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Status *
            </label>
            <select
              id="prop-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as PropertyStatus)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            >
              {(Object.keys(PROPERTY_STATUS_LABELS) as PropertyStatus[]).map((key) => (
                <option key={key} value={key}>
                  {PROPERTY_STATUS_LABELS[key]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="prop-price"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Price / Monthly Rent (KES) *
            </label>
            <input
              id="prop-price"
              type="number"
              min={1}
              required
              value={priceKes}
              onChange={(e) => setPriceKes(e.target.value)}
              placeholder="28000000"
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
          </div>

          <div>
            <label
              htmlFor="prop-region"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Region *
            </label>
            <select
              id="prop-region"
              value={region}
              onChange={(e) => setRegion(e.target.value as Region)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            >
              <option value="Nairobi">Nairobi</option>
              <option value="Kiambu">Kiambu</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="prop-location"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Location / Sub-market *
            </label>
            <input
              id="prop-location"
              list="apogee-submarket-list"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
            <datalist id="apogee-submarket-list">
              {suggestedLocations.map((loc) => (
                <option key={loc} value={loc} />
              ))}
            </datalist>
          </div>

          <div>
            <label
              htmlFor="prop-type"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Property Type *
            </label>
            <select
              id="prop-type"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value as PropertyType)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            >
              {PROPERTY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="prop-bedrooms"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Bedrooms *
            </label>
            <select
              id="prop-bedrooms"
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value as BedroomOption)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            >
              {BEDROOM_OPTIONS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="prop-bathrooms"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Bathrooms
            </label>
            <input
              id="prop-bathrooms"
              type="number"
              min={0}
              value={bathrooms}
              onChange={(e) => setBathrooms(e.target.value)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
          </div>

          <div>
            <label
              htmlFor="prop-area"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Floor Area / Plot Size *
            </label>
            <input
              id="prop-area"
              type="text"
              required
              value={areaLabel}
              onChange={(e) => setAreaLabel(e.target.value)}
              placeholder="e.g., 290 sqm or 0.5 Acre"
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
          </div>

          <div>
            <label
              htmlFor="prop-title-type"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Title Type *
            </label>
            <select
              id="prop-title-type"
              value={titleType}
              onChange={(e) => setTitleType(e.target.value as TitleType)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            >
              <option value="Freehold">Freehold</option>
              <option value="Leasehold">Leasehold</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="prop-year"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Year Built
            </label>
            <input
              id="prop-year"
              type="number"
              min={1950}
              max={2035}
              value={yearBuilt}
              onChange={(e) => setYearBuilt(e.target.value)}
              placeholder="2024"
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
          </div>

          <div>
            <label
              htmlFor="prop-parking"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Parking Spaces
            </label>
            <input
              id="prop-parking"
              type="number"
              min={0}
              value={parkingSpaces}
              onChange={(e) => setParkingSpaces(e.target.value)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
          </div>

          <div>
            <label
              htmlFor="prop-service-charge"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Service Charge
            </label>
            <input
              id="prop-service-charge"
              type="text"
              value={serviceCharge}
              onChange={(e) => setServiceCharge(e.target.value)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
          </div>

          <div>
            <label
              htmlFor="prop-avail-date"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Availability Date
            </label>
            <input
              id="prop-avail-date"
              type="text"
              value={availabilityDate}
              onChange={(e) => setAvailabilityDate(e.target.value)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
          </div>

          <div className="flex items-center gap-3 pt-5">
            <input
              id="prop-featured"
              type="checkbox"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="h-4 w-4 accent-[#0a0a0a]"
            />
            <label
              htmlFor="prop-featured"
              className="font-display text-xs uppercase tracking-[0.16em] text-[#0a0a0a]"
            >
              Feature on Home Page
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="prop-overview"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Property Details / Overview *
            </label>
            <textarea
              id="prop-overview"
              rows={4}
              required
              value={overview}
              onChange={(e) => setOverview(e.target.value)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
          </div>

          <div>
            <label
              htmlFor="prop-surroundings"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Access & Surrounding Infrastructure *
            </label>
            <textarea
              id="prop-surroundings"
              rows={4}
              required
              value={surroundings}
              onChange={(e) => setSurroundings(e.target.value)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="prop-amenities"
            className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
          >
            Features & Utilities (comma-separated)
          </label>
          <input
            id="prop-amenities"
            type="text"
            value={amenitiesText}
            onChange={(e) => setAmenitiesText(e.target.value)}
            placeholder="Borehole Water, Full Backup Generator, DSQ, 24/7 Security"
            className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-sm text-[#0a0a0a]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-zinc-200 pt-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="prop-seo-title"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Page SEO Title Override
            </label>
            <input
              id="prop-seo-title"
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-xs text-[#0a0a0a]"
            />
          </div>
          <div>
            <label
              htmlFor="prop-seo-desc"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Page Meta Description Override
            </label>
            <input
              id="prop-seo-desc"
              type="text"
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-xs text-[#0a0a0a]"
            />
          </div>
          <div>
            <label
              htmlFor="prop-seo-keywords"
              className="mb-1.5 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Page Keywords (comma-separated)
            </label>
            <input
              id="prop-seo-keywords"
              type="text"
              value={seoKeywordsText}
              onChange={(e) => setSeoKeywordsText(e.target.value)}
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-xs text-[#0a0a0a]"
            />
          </div>
        </div>

        <AdminMediaUploader
          media={media}
          onChange={setMedia}
          propertyContext={{
            title,
            listingType,
            propertyType,
            bedrooms,
            location,
            region,
            areaLabel,
          }}
        />

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-zinc-200 pt-5">
          <button
            type="button"
            onClick={onCancel}
            className="border border-zinc-300 px-6 py-3 font-display text-xs uppercase tracking-[0.18em] text-zinc-700 hover:border-[#0a0a0a]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="bg-[#0a0a0a] px-7 py-3 font-display text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
          >
            {saving
              ? 'Saving Listing...'
              : isEditing
                ? 'Save Changes'
                : 'Publish Listing'}
          </button>
        </div>
      </form>
    </div>
  );
}
