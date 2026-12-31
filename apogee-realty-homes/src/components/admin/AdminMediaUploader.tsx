'use client';

import { useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  Film,
  Link2,
  Sparkles,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  formatStorageBytes,
  generateMediaSeoSuggestions,
  IMAGE_COMPRESSION_TARGET,
  validateMediaSeo,
} from '@/lib/media-seo';
import type {
  BedroomOption,
  ListingType,
  MediaKind,
  PropertyMediaInput,
  PropertyType,
  Region,
} from '@/types/property';

export interface AdminMediaUploaderProps {
  media: PropertyMediaInput[];
  onChange: (next: PropertyMediaInput[]) => void;
  propertyContext: {
    title: string;
    listingType: ListingType;
    propertyType: PropertyType;
    bedrooms: BedroomOption;
    location: string;
    region: Region;
    areaLabel: string;
  };
}

async function compressImageToWebp(file: File): Promise<{
  blob: Blob;
  fileName: string;
  width: number;
  height: number;
}> {
  const imageUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Failed to decode image file.'));
      el.src = imageUrl;
    });

    const maxW = IMAGE_COMPRESSION_TARGET.maxWidthPx;
    const maxH = IMAGE_COMPRESSION_TARGET.maxHeightPx;
    const scale = Math.min(1, maxW / img.width, maxH / img.height);
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return { blob: file, fileName: file.name, width: img.width, height: img.height };
    }
    ctx.drawImage(img, 0, 0, width, height);

    const webpBlob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/webp', IMAGE_COMPRESSION_TARGET.targetQualityWebp)
    );

    if (!webpBlob || webpBlob.size >= file.size) {
      return { blob: file, fileName: file.name, width, height };
    }

    const baseName = file.name.replace(/\.[^/.]+$/, '');
    return {
      blob: webpBlob,
      fileName: `${baseName}.webp`,
      width,
      height,
    };
  } finally {
    URL.revokeObjectURL(imageUrl);
  }
}

export function AdminMediaUploader({
  media,
  onChange,
  propertyContext,
}: AdminMediaUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [externalUrl, setExternalUrl] = useState('');
  const [externalType, setExternalType] = useState<MediaKind>('image');
  const [externalThumbnailUrl, setExternalThumbnailUrl] = useState('');

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);
    setUploading(true);

    try {
      const added: PropertyMediaInput[] = [];

      for (const rawFile of Array.from(files)) {
        const isVideo = rawFile.type.startsWith('video/');
        const formData = new FormData();

        if (isVideo) {
          formData.append('file', rawFile);
          formData.append('mediaType', 'video');
        } else {
          const optimized = await compressImageToWebp(rawFile);
          const uploadFile = new File([optimized.blob], optimized.fileName, {
            type: optimized.blob.type || 'image/webp',
          });
          formData.append('file', uploadFile);
          formData.append('mediaType', 'image');
          formData.append('width', String(optimized.width));
          formData.append('height', String(optimized.height));
        }

        const res = await fetch('/api/admin/media/upload', {
          method: 'POST',
          body: formData,
        });
        const data = (await res.json()) as {
          url?: string;
          mediaType?: MediaKind;
          fileSizeBytes?: number;
          width?: number | null;
          height?: number | null;
          error?: string;
        };

        if (!res.ok || !data.url) {
          throw new Error(data.error || `Upload failed for ${rawFile.name}`);
        }

        const isFirstOverall = media.length + added.length === 0;
        const suggestion = generateMediaSeoSuggestions({
          title: propertyContext.title || 'Property Listing',
          listingType: propertyContext.listingType,
          propertyType: propertyContext.propertyType,
          bedrooms: propertyContext.bedrooms,
          location: propertyContext.location || 'Nairobi',
          region: propertyContext.region,
          areaLabel: propertyContext.areaLabel,
          mediaType: data.mediaType ?? (isVideo ? 'video' : 'image'),
          isCover: isFirstOverall,
        });

        added.push({
          mediaType: data.mediaType ?? (isVideo ? 'video' : 'image'),
          url: data.url,
          thumbnailUrl: null,
          width: data.width ?? null,
          height: data.height ?? null,
          fileSizeBytes: data.fileSizeBytes ?? rawFile.size,
          sortOrder: media.length + added.length,
          isCover: isFirstOverall,
          ...suggestion,
        });
      }

      onChange([...media, ...added]);
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : 'Unable to upload media.'
      );
    } finally {
      setUploading(false);
    }
  };

  const handleAddExternalUrl = () => {
    const cleanUrl = externalUrl.trim();
    if (!cleanUrl) return;
    setUploadError(null);

    const isFirst = media.length === 0;
    const suggestion = generateMediaSeoSuggestions({
      title: propertyContext.title || 'Property Listing',
      listingType: propertyContext.listingType,
      propertyType: propertyContext.propertyType,
      bedrooms: propertyContext.bedrooms,
      location: propertyContext.location || 'Nairobi',
      region: propertyContext.region,
      areaLabel: propertyContext.areaLabel,
      mediaType: externalType,
      isCover: isFirst && externalType === 'image',
    });

    onChange([
      ...media,
      {
        mediaType: externalType,
        url: cleanUrl,
        thumbnailUrl: externalThumbnailUrl.trim() || null,
        width: externalType === 'image' ? 1600 : 1920,
        height: externalType === 'image' ? 1067 : 1080,
        fileSizeBytes: 0,
        sortOrder: media.length,
        isCover: isFirst && externalType === 'image',
        ...suggestion,
      },
    ]);

    setExternalUrl('');
    setExternalThumbnailUrl('');
  };

  const updateItem = (index: number, patch: Partial<PropertyMediaInput>) => {
    const next = media.map((item, idx) => (idx === index ? { ...item, ...patch } : item));
    onChange(next);
  };

  const setAsCover = (index: number) => {
    const next = media.map((item, idx) => ({
      ...item,
      isCover: idx === index,
    }));
    onChange(next);
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= media.length) return;
    const next = [...media];
    const [removed] = next.splice(index, 1);
    next.splice(target, 0, removed);
    onChange(next.map((item, idx) => ({ ...item, sortOrder: idx })));
  };

  const removeItem = (index: number) => {
    const next = media
      .filter((_, idx) => idx !== index)
      .map((item, idx) => ({ ...item, sortOrder: idx }));
    if (next.length > 0 && !next.some((item) => item.isCover)) {
      next[0].isCover = true;
    }
    onChange(next);
  };

  const autofillItemSeo = (index: number) => {
    const item = media[index];
    const suggestion = generateMediaSeoSuggestions({
      title: propertyContext.title || 'Property Listing',
      listingType: propertyContext.listingType,
      propertyType: propertyContext.propertyType,
      bedrooms: propertyContext.bedrooms,
      location: propertyContext.location || 'Nairobi',
      region: propertyContext.region,
      areaLabel: propertyContext.areaLabel,
      mediaType: item.mediaType,
      isCover: item.isCover,
    });
    updateItem(index, suggestion);
  };

  return (
    <div className="space-y-5 border border-zinc-200 bg-[#F9F8F6] p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-xs font-medium uppercase tracking-[0.2em] text-[#2b304e]">
            Property Media & Mandatory SEO Labels
          </h3>
          <p className="mt-1 text-xs text-zinc-600">
            Images are automatically optimized to WebP (max 1920px) to stay within the 2.0 GB
            budget. Every asset requires descriptive SEO metadata before saving.
          </p>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 bg-[#2b304e] px-4 py-2.5 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:bg-zinc-800">
          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{uploading ? 'Optimizing & Uploading...' : 'Upload Images / Video'}</span>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm"
            disabled={uploading}
            onChange={(e) => void handleFileUpload(e.target.files)}
            className="sr-only"
          />
        </label>
      </div>

      {uploadError && (
        <div
          role="alert"
          className="flex items-start gap-2 border border-red-800/30 bg-red-50 p-3 text-xs text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{uploadError}</span>
        </div>
      )}

      {/* Add External Image/Video URL */}
      <div className="grid grid-cols-1 gap-3 border border-zinc-200 bg-white p-4 sm:grid-cols-12">
        <div className="sm:col-span-2">
          <label
            htmlFor="ext-media-type"
            className="mb-1 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
          >
            Kind
          </label>
          <select
            id="ext-media-type"
            value={externalType}
            onChange={(e) => setExternalType(e.target.value as MediaKind)}
            className="w-full border border-zinc-300 bg-[#F9F8F6] px-2.5 py-2 text-xs text-[#2b304e]"
          >
            <option value="image">Image</option>
            <option value="video">Video Tour</option>
          </select>
        </div>

        <div className={externalType === 'video' ? 'sm:col-span-4' : 'sm:col-span-8'}>
          <label
            htmlFor="ext-media-url"
            className="mb-1 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
          >
            Hosted Image or Video URL
          </label>
          <input
            id="ext-media-url"
            type="url"
            value={externalUrl}
            onChange={(e) => setExternalUrl(e.target.value)}
            placeholder="https://..."
            className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-xs text-[#2b304e]"
          />
        </div>

        {externalType === 'video' && (
          <div className="sm:col-span-4">
            <label
              htmlFor="ext-media-thumb"
              className="mb-1 block font-display text-[10px] uppercase tracking-[0.18em] text-zinc-600"
            >
              Video Poster Thumbnail URL
            </label>
            <input
              id="ext-media-thumb"
              type="url"
              value={externalThumbnailUrl}
              onChange={(e) => setExternalThumbnailUrl(e.target.value)}
              placeholder="https://... (optional)"
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3 py-2 text-xs text-[#2b304e]"
            />
          </div>
        )}

        <div className="flex items-end sm:col-span-2">
          <button
            type="button"
            onClick={handleAddExternalUrl}
            disabled={!externalUrl.trim()}
            className="inline-flex w-full items-center justify-center gap-1.5 border border-[#2b304e] px-3 py-2 font-display text-[10px] font-medium uppercase tracking-[0.16em] text-[#2b304e] hover:bg-[#2b304e] hover:text-white disabled:opacity-40"
          >
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add URL</span>
          </button>
        </div>
      </div>

      {/* Media List with Mandatory SEO Editors */}
      {media.length === 0 ? (
        <p className="border border-dashed border-zinc-300 bg-white py-8 text-center text-xs text-zinc-500">
          No media added yet. Upload optimized photos/videos or paste a CDN URL above.
        </p>
      ) : (
        <div className="space-y-4">
          {media.map((item, idx) => {
            const seoCheck = validateMediaSeo(item);
            return (
              <div
                key={`${item.url}-${idx}`}
                className="border border-zinc-200 bg-white p-4 sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="w-full shrink-0 sm:w-40">
                    <div className="relative aspect-[4/3] overflow-hidden border border-zinc-200 bg-zinc-100">
                      {item.mediaType === 'video' ? (
                        item.thumbnailUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={item.thumbnailUrl}
                            alt={item.alt_text || 'Video tour thumbnail'}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-900 text-white">
                            <Film className="h-5 w-5" aria-hidden="true" />
                            <span className="mt-1 text-[10px] uppercase">Video</span>
                          </div>
                        )
                      ) : (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={item.url}
                          alt={item.alt_text || 'Uploaded property preview'}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-500">
                      <span>{item.mediaType.toUpperCase()}</span>
                      <span>
                        {item.fileSizeBytes > 0
                          ? formatStorageBytes(item.fileSizeBytes)
                          : 'External URL'}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {item.mediaType === 'image' && (
                        <button
                          type="button"
                          onClick={() => setAsCover(idx)}
                          className={`inline-flex items-center gap-1 border px-2 py-1 text-[10px] uppercase tracking-wider ${
                            item.isCover
                              ? 'border-[#2b304e] bg-[#2b304e] text-white'
                              : 'border-zinc-300 text-zinc-700 hover:border-[#2b304e]'
                          }`}
                        >
                          <Star className="h-3 w-3" aria-hidden="true" />
                          <span>{item.isCover ? 'Cover' : 'Set Cover'}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => moveItem(idx, -1)}
                        disabled={idx === 0}
                        aria-label="Move media up"
                        className="border border-zinc-300 p-1 text-zinc-600 hover:border-[#2b304e] disabled:opacity-30"
                      >
                        <ArrowUp className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveItem(idx, 1)}
                        disabled={idx === media.length - 1}
                        aria-label="Move media down"
                        className="border border-zinc-300 p-1 text-zinc-600 hover:border-[#2b304e] disabled:opacity-30"
                      >
                        <ArrowDown className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(idx)}
                        aria-label="Remove media item"
                        className="border border-red-200 p-1 text-red-700 hover:border-red-700"
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-medium ${
                          seoCheck.valid ? 'text-emerald-800' : 'text-red-700'
                        }`}
                      >
                        {seoCheck.valid
                          ? 'SEO metadata complete'
                          : 'Complete all required SEO fields below'}
                      </span>

                      <button
                        type="button"
                        onClick={() => autofillItemSeo(idx)}
                        className="inline-flex items-center gap-1.5 border border-zinc-300 bg-[#F9F8F6] px-3 py-1 text-[11px] font-medium text-[#2b304e] transition-colors hover:border-[#2b304e]"
                      >
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        <span>Auto-fill SEO suggestions from property details</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor={`media-alt-${idx}`}
                          className="mb-1 block text-[11px] font-medium text-zinc-700"
                        >
                          Alt Text *
                        </label>
                        <input
                          id={`media-alt-${idx}`}
                          type="text"
                          value={item.alt_text}
                          onChange={(e) => updateItem(idx, { alt_text: e.target.value })}
                          className="w-full border border-zinc-300 bg-[#F9F8F6] px-2.5 py-1.5 text-xs text-[#2b304e]"
                        />
                        {seoCheck.errors.alt_text && (
                          <p className="mt-1 text-[11px] text-red-700">
                            {seoCheck.errors.alt_text}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor={`media-title-${idx}`}
                          className="mb-1 block text-[11px] font-medium text-zinc-700"
                        >
                          SEO Title *
                        </label>
                        <input
                          id={`media-title-${idx}`}
                          type="text"
                          value={item.seo_title}
                          onChange={(e) => updateItem(idx, { seo_title: e.target.value })}
                          className="w-full border border-zinc-300 bg-[#F9F8F6] px-2.5 py-1.5 text-xs text-[#2b304e]"
                        />
                        {seoCheck.errors.seo_title && (
                          <p className="mt-1 text-[11px] text-red-700">
                            {seoCheck.errors.seo_title}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor={`media-desc-${idx}`}
                        className="mb-1 block text-[11px] font-medium text-zinc-700"
                      >
                        SEO Description *
                      </label>
                      <textarea
                        id={`media-desc-${idx}`}
                        rows={2}
                        value={item.seo_description}
                        onChange={(e) =>
                          updateItem(idx, { seo_description: e.target.value })
                        }
                        className="w-full border border-zinc-300 bg-[#F9F8F6] px-2.5 py-1.5 text-xs text-[#2b304e]"
                      />
                      {seoCheck.errors.seo_description && (
                        <p className="mt-1 text-[11px] text-red-700">
                          {seoCheck.errors.seo_description}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`media-keywords-${idx}`}
                        className="mb-1 block text-[11px] font-medium text-zinc-700"
                      >
                        SEO Keywords (comma-separated, min 2) *
                      </label>
                      <input
                        id={`media-keywords-${idx}`}
                        type="text"
                        value={item.seo_keywords.join(', ')}
                        onChange={(e) =>
                          updateItem(idx, {
                            seo_keywords: e.target.value
                              .split(',')
                              .map((kw) => kw.trim())
                              .filter(Boolean),
                          })
                        }
                        className="w-full border border-zinc-300 bg-[#F9F8F6] px-2.5 py-1.5 text-xs text-[#2b304e]"
                      />
                      {seoCheck.errors.seo_keywords && (
                        <p className="mt-1 text-[11px] text-red-700">
                          {seoCheck.errors.seo_keywords}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
