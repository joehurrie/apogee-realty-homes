import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const isMaintenanceMode = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true';
    const { pathname } = request.nextUrl;

    // Allow Next.js internal files, static images, and the maintenance page itself
    if (
        pathname.startsWith('/_next') ||
        pathname.startsWith('/images') ||
        pathname === '/maintenance' ||
        pathname === '/favicon.ico'
    ) {
        return NextResponse.next();
    }

    if (isMaintenanceMode) {
        return NextResponse.rewrite(new URL('/maintenance', request.url));
    }

    return NextResponse.next();
}