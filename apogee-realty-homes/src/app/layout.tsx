import type { Metadata } from 'next';
import { Inter, Montserrat, Plus_Jakarta_Sans } from 'next/font/google';
import { SiteShell } from '@/components/layout';
import {
  buildOrganizationSchema,
  getSiteUrl,
  serializeJsonLd,
} from '@/lib/schema';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  variable: '--font-jakarta',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Properties in Nairobi | Sale & Rent | Apogee Realty Homes',
    template: '%s | Apogee Realty Homes — Nairobi',
  },
  description:
    'Browse verified homes, land, and commercial properties in Nairobi. Accurate availability, clear KES pricing, and direct site viewings.',
  keywords: [
    'properties in Nairobi',
    'property for sale Nairobi',
    'houses for rent Nairobi',
    'apartments Kilimani Westlands',
    'homes in Karen Runda Lavington',
    'Apogee Realty Homes',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_KE',
    url: siteUrl,
    siteName: 'Apogee Realty Homes',
    title: 'Properties in Nairobi | Sale & Rent | Apogee Realty Homes',
    description:
      'Browse verified homes, land, and commercial properties in Nairobi. Accurate availability, clear KES pricing, and direct site viewings.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Properties in Nairobi | Sale & Rent | Apogee Realty Homes',
    description:
      'Browse verified homes, land, and commercial properties in Nairobi. Accurate availability, clear KES pricing, and direct site viewings.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = buildOrganizationSchema();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${jakarta.variable} ${inter.variable} ${montserrat.variable} h-full scroll-smooth antialiased`}
    >
      <body
        suppressHydrationWarning
        className="font-sans min-h-full flex flex-col bg-white text-[#2b304e] selection:bg-[#F5C400] selection:text-[#2b304e]"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(organizationSchema),
          }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
