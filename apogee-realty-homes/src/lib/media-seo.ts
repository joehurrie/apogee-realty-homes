import type {
  BedroomOption,
  ListingType,
  MediaKind,
  MediaSeoMetadata,
  PropertyType,
  Region,
} from '@/types/property';

/** Total media storage budget across the platform (2.0 GB). */
export const MAX_MEDIA_STORAGE_BYTES = 2 * 1024 * 1024 * 1024; // 2,147,483,648 bytes

export const IMAGE_COMPRESSION_TARGET = {
  preferredFormats: ['image/avif', 'image/webp'] as const,
  acceptedInputFormats: ['image/avif', 'image/webp', 'image/jpeg', 'image/png'] as const,
  maxWidthPx: 1920,
  maxHeightPx: 1440,
  targetQualityWebp: 0.82,
  targetQualityAvif: 0.72,
  targetFileSizeBytes: 350 * 1024, // 350 KB ideal target per optimized photo
  hardMaxFileSizeBytes: 1.5 * 1024 * 1024, // 1.5 MB ceiling per uploaded photo
} as const;

export const VIDEO_COMPRESSION_TARGET = {
  preferredFormats: ['video/mp4', 'video/webm'] as const,
  maxWidthPx: 1920,
  maxHeightPx: 1080,
  targetBitrateMbps: 2.5,
  targetFileSizeBytes: 25 * 1024 * 1024, // 25 MB ideal walkthrough clip
  hardMaxFileSizeBytes: 45 * 1024 * 1024, // 45 MB ceiling per hosted walkthrough clip
} as const;

const RAW_FILENAME_PATTERNS: RegExp[] = [
  /^(img|dsc|vid|mov|pxl|dcim|untitled)([_-]|\d)+[a-z0-9_-]*$/i,
  /^(screenshot|whatsapp[\s_-]*image|photo|image|video)[\s_-]*\d[\d\s_.:-]*(\.[a-z0-9]+)?$/i,
  /^(image|photo|video|picture|untitled|file)$/i,
  /\.(jpe?g|png|webp|avif|gif|heic|mp4|mov|webm|avi)$/i,
  /^[a-f0-9]{16,}$/i,
];

export interface MediaSeoValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof MediaSeoMetadata, string>>;
}

export interface StorageBudgetStatus {
  allowed: boolean;
  currentUsedBytes: number;
  incomingBytes: number;
  projectedUsedBytes: number;
  remainingBytes: number;
  budgetBytes: number;
  usagePercent: number;
  warningLevel: 'ok' | 'warning' | 'critical' | 'exceeded';
  formattedUsed: string;
  formattedBudget: string;
  formattedRemaining: string;
}

export interface CompressionCheckResult {
  withinHardLimit: boolean;
  meetsIdealTarget: boolean;
  isPreferredFormat: boolean;
  warnings: string[];
  errors: string[];
}

export interface MediaSeoSuggestionInput {
  title: string;
  listingType: ListingType;
  propertyType: PropertyType;
  bedrooms: BedroomOption;
  location: string;
  region: Region;
  areaLabel?: string;
  mediaType?: MediaKind;
  sceneHint?: string;
  isCover?: boolean;
}

/**
 * Checks whether a string resembles an unedited camera or file name rather than
 * descriptive human-readable copy.
 */
export function looksLikeRawFilename(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  return RAW_FILENAME_PATTERNS.some((pattern) => pattern.test(trimmed));
}

/**
 * Formats byte counts into readable KB, MB, or GB units for admin telemetry.
 */
export function formatStorageBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const kb = 1024;
  const mb = kb * 1024;
  const gb = mb * 1024;

  if (bytes >= gb) {
    return `${(bytes / gb).toFixed(2)} GB`;
  }
  if (bytes >= mb) {
    return `${(bytes / mb).toFixed(1)} MB`;
  }
  if (bytes >= kb) {
    return `${Math.round(bytes / kb)} KB`;
  }
  return `${Math.round(bytes)} B`;
}

/**
 * Validates that every uploaded or seeded media asset includes descriptive,
 * non-filename SEO metadata required for accessibility, ImageObject/VideoObject JSON-LD,
 * and search indexing.
 */
export function validateMediaSeo(
  metadata: Partial<MediaSeoMetadata>
): MediaSeoValidationResult {
  const errors: Partial<Record<keyof MediaSeoMetadata, string>> = {};

  const altText = metadata.alt_text?.trim() ?? '';
  const seoTitle = metadata.seo_title?.trim() ?? '';
  const seoDescription = metadata.seo_description?.trim() ?? '';
  const seoKeywords = Array.isArray(metadata.seo_keywords)
    ? metadata.seo_keywords.map((kw) => kw.trim()).filter(Boolean)
    : [];

  if (!altText) {
    errors.alt_text = 'Alt text is required for every image and video.';
  } else if (looksLikeRawFilename(altText)) {
    errors.alt_text = 'Alt text must describe the scene/property, not a raw filename.';
  } else if (altText.length < 12 || altText.length > 180) {
    errors.alt_text = 'Alt text must be between 12 and 180 characters.';
  }

  if (!seoTitle) {
    errors.seo_title = 'SEO title is required for every media asset.';
  } else if (looksLikeRawFilename(seoTitle)) {
    errors.seo_title = 'SEO title must be descriptive, not a raw filename.';
  } else if (seoTitle.length < 10 || seoTitle.length > 140) {
    errors.seo_title = 'SEO title must be between 10 and 140 characters.';
  }

  if (!seoDescription) {
    errors.seo_description = 'SEO description is required for search and schema markup.';
  } else if (looksLikeRawFilename(seoDescription)) {
    errors.seo_description = 'SEO description cannot be a raw filename.';
  } else if (seoDescription.length < 25 || seoDescription.length > 350) {
    errors.seo_description = 'SEO description must be between 25 and 350 characters.';
  }

  if (seoKeywords.length < 2) {
    errors.seo_keywords =
      'Provide at least 2 location or property SEO keywords (e.g., "house for sale Runda", "Nairobi real estate").';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Throws a descriptive error if mandatory media SEO fields are missing or invalid.
 */
export function assertMediaSeo(metadata: Partial<MediaSeoMetadata>): MediaSeoMetadata {
  const result = validateMediaSeo(metadata);
  if (!result.valid) {
    const details = Object.entries(result.errors)
      .map(([field, msg]) => `${field}: ${msg}`)
      .join('; ');
    throw new Error(`Invalid media SEO metadata — ${details}`);
  }

  return {
    alt_text: metadata.alt_text!.trim(),
    seo_title: metadata.seo_title!.trim(),
    seo_description: metadata.seo_description!.trim(),
    seo_keywords: metadata.seo_keywords!.map((kw) => kw.trim()).filter(Boolean),
  };
}

/**
 * Evaluates current and projected usage against the 2.0 GB Neon/object storage budget.
 */
export function checkStorageBudget(
  currentUsedBytes: number,
  incomingBytes = 0,
  budgetBytes = MAX_MEDIA_STORAGE_BYTES
): StorageBudgetStatus {
  const safeCurrent = Math.max(0, currentUsedBytes);
  const safeIncoming = Math.max(0, incomingBytes);
  const projectedUsedBytes = safeCurrent + safeIncoming;
  const remainingBytes = Math.max(0, budgetBytes - projectedUsedBytes);
  const usagePercent = Math.min(100, Number(((projectedUsedBytes / budgetBytes) * 100).toFixed(2)));
  const allowed = projectedUsedBytes <= budgetBytes;

  let warningLevel: StorageBudgetStatus['warningLevel'] = 'ok';
  if (!allowed) {
    warningLevel = 'exceeded';
  } else if (usagePercent >= 90) {
    warningLevel = 'critical';
  } else if (usagePercent >= 75) {
    warningLevel = 'warning';
  }

  return {
    allowed,
    currentUsedBytes: safeCurrent,
    incomingBytes: safeIncoming,
    projectedUsedBytes,
    remainingBytes,
    budgetBytes,
    usagePercent,
    warningLevel,
    formattedUsed: formatStorageBytes(safeCurrent),
    formattedBudget: formatStorageBytes(budgetBytes),
    formattedRemaining: formatStorageBytes(remainingBytes),
  };
}

/**
 * Validates file format and byte size against compression targets for images and walkthrough videos.
 */
export function evaluateMediaCompression(params: {
  mediaType: MediaKind;
  mimeType?: string;
  fileSizeBytes: number;
  width?: number | null;
  height?: number | null;
}): CompressionCheckResult {
  const warnings: string[] = [];
  const errors: string[] = [];
  const { mediaType, mimeType, fileSizeBytes, width } = params;

  if (fileSizeBytes < 0 || !Number.isFinite(fileSizeBytes)) {
    errors.push('File size must be a valid non-negative byte count.');
  }

  if (mediaType === 'image') {
    const isPreferredFormat = mimeType
      ? (IMAGE_COMPRESSION_TARGET.preferredFormats as readonly string[]).includes(mimeType)
      : true;

    if (
      mimeType &&
      !(IMAGE_COMPRESSION_TARGET.acceptedInputFormats as readonly string[]).includes(mimeType)
    ) {
      errors.push(`Unsupported image MIME type "${mimeType}". Use AVIF, WebP, JPEG, or PNG.`);
    } else if (!isPreferredFormat) {
      warnings.push('Convert image to AVIF or WebP before upload to conserve the 2 GB storage budget.');
    }

    if (fileSizeBytes > IMAGE_COMPRESSION_TARGET.hardMaxFileSizeBytes) {
      errors.push(
        `Image size (${formatStorageBytes(fileSizeBytes)}) exceeds the ${formatStorageBytes(
          IMAGE_COMPRESSION_TARGET.hardMaxFileSizeBytes
        )} ceiling. Compress to WebP/AVIF under ${formatStorageBytes(
          IMAGE_COMPRESSION_TARGET.targetFileSizeBytes
        )}.`
      );
    } else if (fileSizeBytes > IMAGE_COMPRESSION_TARGET.targetFileSizeBytes) {
      warnings.push(
        `Image size (${formatStorageBytes(fileSizeBytes)}) is above the ${formatStorageBytes(
          IMAGE_COMPRESSION_TARGET.targetFileSizeBytes
        )} optimization target.`
      );
    }

    if (width && width > IMAGE_COMPRESSION_TARGET.maxWidthPx) {
      warnings.push(
        `Image width (${width}px) exceeds ${IMAGE_COMPRESSION_TARGET.maxWidthPx}px; resize before storage.`
      );
    }

    return {
      withinHardLimit: errors.length === 0,
      meetsIdealTarget:
        errors.length === 0 &&
        fileSizeBytes <= IMAGE_COMPRESSION_TARGET.targetFileSizeBytes &&
        isPreferredFormat,
      isPreferredFormat,
      warnings,
      errors,
    };
  }

  const isPreferredVideo = mimeType
    ? (VIDEO_COMPRESSION_TARGET.preferredFormats as readonly string[]).includes(mimeType)
    : true;

  if (mimeType && !isPreferredVideo) {
    errors.push(`Unsupported video MIME type "${mimeType}". Use MP4 or WebM.`);
  }

  if (fileSizeBytes > VIDEO_COMPRESSION_TARGET.hardMaxFileSizeBytes) {
    errors.push(
      `Video size (${formatStorageBytes(fileSizeBytes)}) exceeds the ${formatStorageBytes(
        VIDEO_COMPRESSION_TARGET.hardMaxFileSizeBytes
      )} hosted clip limit. Compress to 1080p MP4/WebM or link an external tour.`
    );
  } else if (fileSizeBytes > VIDEO_COMPRESSION_TARGET.targetFileSizeBytes) {
    warnings.push(
      `Video size (${formatStorageBytes(fileSizeBytes)}) is above the ${formatStorageBytes(
        VIDEO_COMPRESSION_TARGET.targetFileSizeBytes
      )} target.`
    );
  }

  return {
    withinHardLimit: errors.length === 0,
    meetsIdealTarget:
      errors.length === 0 &&
      fileSizeBytes <= VIDEO_COMPRESSION_TARGET.targetFileSizeBytes &&
      isPreferredVideo,
    isPreferredFormat: isPreferredVideo,
    warnings,
    errors,
  };
}

/**
 * Returns the compression profile used by client/server uploaders.
 */
export function getCompressionTarget(mediaType: MediaKind) {
  return mediaType === 'image' ? IMAGE_COMPRESSION_TARGET : VIDEO_COMPRESSION_TARGET;
}

/**
 * Generates clean, descriptive SEO metadata suggestions from property details
 * for the admin media uploader ("Auto-fill SEO suggestions from property details").
 */
export function generateMediaSeoSuggestions(
  input: MediaSeoSuggestionInput
): MediaSeoMetadata {
  const intentPhrase = input.listingType === 'sale' ? 'for sale' : 'for rent';
  const bedroomLabel =
    input.propertyType === 'Land' || input.propertyType === 'Commercial' || input.bedrooms === 'N/A'
      ? ''
      : input.bedrooms === 'Studio'
        ? 'Studio '
        : `${input.bedrooms}-bedroom `;

  const propertyDescriptor = `${bedroomLabel}${input.propertyType.toLowerCase()}`.trim();
  const scene = input.sceneHint?.trim()
    ? input.sceneHint.trim()
    : input.mediaType === 'video'
      ? 'guided walkthrough video tour'
      : input.isCover
        ? 'exterior and main facade view'
        : 'interior and living space view';

  const areaSnippet = input.areaLabel ? ` (${input.areaLabel})` : '';

  const alt_text = `${propertyDescriptor.charAt(0).toUpperCase()}${propertyDescriptor.slice(1)} ${intentPhrase} in ${input.location}, ${input.region} — ${scene}`;
  const seo_title = `${input.title} — ${scene} | ${input.location}, ${input.region}`;
  const seo_description = `${scene.charAt(0).toUpperCase()}${scene.slice(1)} of ${propertyDescriptor} ${intentPhrase} in ${input.location}, ${input.region}${areaSnippet}. Verified listing by Apogee Realty Homes.`;

  const seo_keywords = Array.from(
    new Set([
      `${input.propertyType.toLowerCase()} ${intentPhrase} ${input.location}`,
      `${input.location} ${input.region} real estate`,
      `${propertyDescriptor} ${input.location}`,
      `${input.region} property ${intentPhrase}`,
      'Apogee Realty Homes Kenya',
    ])
  );

  return {
    alt_text: alt_text.slice(0, 180),
    seo_title: seo_title.slice(0, 140),
    seo_description: seo_description.slice(0, 350),
    seo_keywords,
  };
}
