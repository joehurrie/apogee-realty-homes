import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getMediaStorageBudgetStatus } from '@/lib/db';
import { evaluateMediaCompression } from '@/lib/media-seo';
import type { MediaKind } from '@/types/property';

const EXTENSION_BY_MIME: Record<string, string> = {
  'image/avif': 'avif',
  'image/webp': 'webp',
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'video/mp4': 'mp4',
  'video/webm': 'webm',
};

export async function POST(request: Request) {
  const authorized = await isAdminAuthenticated();
  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: 'Invalid multipart upload.' }, { status: 400 });
  }

  const file = formData.get('file');
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Media file is required.' }, { status: 400 });
  }

  const mediaType =
    formData.get('mediaType') === 'video' || file.type.startsWith('video/')
      ? ('video' as MediaKind)
      : ('image' as MediaKind);

  const widthRaw = formData.get('width');
  const heightRaw = formData.get('height');
  const width = widthRaw ? Number(widthRaw) : null;
  const height = heightRaw ? Number(heightRaw) : null;

  const compression = evaluateMediaCompression({
    mediaType,
    mimeType: file.type,
    fileSizeBytes: file.size,
    width,
    height,
  });

  if (!compression.withinHardLimit) {
    return NextResponse.json(
      { error: compression.errors.join(' ') },
      { status: 400 }
    );
  }

  const budget = await getMediaStorageBudgetStatus(file.size);
  if (!budget.allowed) {
    return NextResponse.json(
      {
        error: `Upload would exceed the ${budget.formattedBudget} storage budget (${budget.formattedUsed} currently used).`,
      },
      { status: 413 }
    );
  }

  const ext = EXTENSION_BY_MIME[file.type] || (mediaType === 'video' ? 'mp4' : 'webp');
  const safeBase = file.name
    .replace(/\.[^/.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'apogee-media';
  const uniqueName = `${safeBase}-${crypto.randomUUID().slice(0, 8)}.${ext}`;

  try {
    const uploadDir = path.join(process.cwd(), 'public', 'uploads', 'properties');
    await fs.mkdir(uploadDir, { recursive: true });
    const bytes = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(uploadDir, uniqueName), bytes);

    const basePrefix = process.env.MEDIA_STORAGE_URL?.trim().replace(/\/+$/, '');
    const publicPath = `/uploads/properties/${uniqueName}`;
    const url = basePrefix ? `${basePrefix}${publicPath}` : publicPath;

    return NextResponse.json({
      url,
      mediaType,
      fileSizeBytes: file.size,
      width,
      height,
      warnings: compression.warnings,
      storageBudget: await getMediaStorageBudgetStatus(file.size),
    });
  } catch (error) {
    console.error('Media upload write failed:', error);
    return NextResponse.json(
      {
        error:
          'Local file write failed in this hosting environment. Configure external CDN object storage or paste a hosted AVIF/WebP/MP4 URL directly.',
      },
      { status: 500 }
    );
  }
}
