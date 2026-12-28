import { assertMediaSeo } from '@/lib/media-seo';
import type { CreatePropertyInput, Property } from '@/types/property';

export interface SeedPropertyDefinition extends CreatePropertyInput {
  id: string;
  createdAt: string;
  updatedAt: string;
}

const RAW_SEED_PROPERTIES: SeedPropertyDefinition[] = [
  {
    id: '11111111-1111-4111-8111-111111111101',
    slug: '4-bedroom-standalone-residence-runda-mimosa',
    title: '4-Bedroom Standalone Residence in Runda Mimosa',
    listingType: 'sale',
    status: 'AVAILABLE',
    isFeatured: true,
    priceKes: 78000000,
    region: 'Nairobi',
    location: 'Runda',
    propertyType: 'Standalone Home',
    bedrooms: '4',
    bathrooms: 5,
    areaLabel: '0.5 Acre / 420 sqm',
    titleType: 'Freehold',
    yearBuilt: 2022,
    serviceCharge: 'KES 12,000 / month (estate security & road upkeep)',
    parkingSpaces: 6,
    availabilityDate: 'Immediate',
    overview:
      'Set on a level half-acre plot along a quiet cul-de-sac in Runda Mimosa, this four-bedroom all-en-suite home pairs generous reception rooms with natural light and mature landscaping. Features include a sunken lounge with fireplace, separate dining room opening to a covered terrace, fitted kitchen with pantry, family TV room upstairs, and a detached two-room staff quarter.',
    surroundings:
      'Approximately 10 minutes from the UN Gigiri complex, Village Market, Two Rivers Mall, and international schools including Rosslyn Academy and Potterhouse School. Direct access via Ruaka Link Road and Limuru Road.',
    seoTitle: '4-Bedroom Standalone House for Sale in Runda, Nairobi | Apogee Realty Homes',
    seoDescription:
      'Verified 4-bedroom standalone home on half an acre in Runda Mimosa, Nairobi. KES 78M. Freehold title, manicured garden, and 6 parking bays. Book a viewing.',
    seoKeywords: [
      '4 bedroom house for sale Runda',
      'Runda Mimosa standalone home Nairobi',
      'freehold house Runda Nairobi',
      'homes near UN Gigiri Nairobi',
    ],
    amenities: [
      'Borehole & County Water',
      'Solar Water Heating',
      'Full Backup Generator',
      'Electric Fence & CCTV',
      'Detached Staff Quarters (DSQ)',
      'Private Mature Garden',
    ],
    media: [
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 248000,
        sortOrder: 0,
        isCover: true,
        ...assertMediaSeo({
          alt_text:
            '4-bedroom standalone house with manicured lawn and driveway in Runda Mimosa, Nairobi',
          seo_title: 'Runda Mimosa 4-Bedroom Standalone Residence Exterior Facade',
          seo_description:
            'Front architectural elevation and landscaped garden of a verified 4-bedroom standalone home for sale on half an acre in Runda, Nairobi.',
          seo_keywords: [
            '4 bedroom house for sale Runda',
            'Runda standalone home Nairobi',
            'Apogee Realty Homes Runda',
          ],
        }),
      },
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 215000,
        sortOrder: 1,
        isCover: false,
        ...assertMediaSeo({
          alt_text:
            'Open-plan living room with floor-to-ceiling windows overlooking garden in Runda, Nairobi',
          seo_title: 'Runda Residence Living Room and Terrace Access',
          seo_description:
            'Bright main reception and living space inside the 4-bedroom Runda Mimosa home, opening onto the covered garden veranda.',
          seo_keywords: [
            'Runda house interior Nairobi',
            'luxury living room Runda Mimosa',
          ],
        }),
      },
      {
        mediaType: 'video',
        url: 'https://videos.pexels.com/video-files/3773486/3773486-hd_1920_1080_30fps.mp4',
        thumbnailUrl:
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80&fm=webp',
        width: 1920,
        height: 1080,
        fileSizeBytes: 14500000,
        sortOrder: 2,
        isCover: false,
        ...assertMediaSeo({
          alt_text:
            'Guided walkthrough video tour of 4-bedroom standalone home and garden in Runda, Nairobi',
          seo_title: 'Runda 4-Bedroom Standalone Home Walkthrough Video Tour',
          seo_description:
            'Walkthrough tour showcasing the entrance driveway, main lounge, kitchen, upper bedrooms, and half-acre compound in Runda Mimosa.',
          seo_keywords: [
            'Runda house video tour',
            'house walkthrough Runda Nairobi',
          ],
        }),
      },
    ],
    createdAt: '2026-11-28T09:00:00.000Z',
    updatedAt: '2026-12-01T10:30:00.000Z',
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    slug: '4-bedroom-townhouse-kiambu-road',
    title: '4-Bedroom Contemporary Townhouse off Kiambu Road',
    listingType: 'sale',
    status: 'AVAILABLE',
    isFeatured: true,
    priceKes: 28000000,
    region: 'Kiambu',
    location: 'Kiambu Road',
    propertyType: 'Townhouse',
    bedrooms: '4',
    bathrooms: 4,
    areaLabel: '290 sqm',
    titleType: 'Freehold',
    yearBuilt: 2024,
    serviceCharge: 'KES 15,000 / month',
    parkingSpaces: 3,
    availabilityDate: 'Immediate',
    overview:
      'Located inside a controlled-access residential court off Kiambu Road, this four-bedroom all-en-suite townhouse offers practical family living across three levels. Highlights include a bright dining and living area, fitted open kitchen with breakfast island, roof-level family lounge, private backyard garden, and an independent DSQ.',
    surroundings:
      'Positioned close to Ciata City Mall, Ridgeways Mall, Sabis International School, and Braeburn Garden Estate, with smooth connectivity to Muthaiga and the Northern Bypass.',
    seoTitle: '4-Bedroom Townhouse for Sale off Kiambu Road | Apogee Realty Homes',
    seoDescription:
      '4-bedroom all-en-suite townhouse off Kiambu Road. KES 28M. Available now with freehold title, DSQ, and 3 parking spaces. View specs and book a site viewing.',
    seoKeywords: [
      '4 bedroom townhouse Kiambu Road',
      'houses for sale Kiambu Road',
      'gated community townhouse Kiambu',
    ],
    amenities: [
      'Borehole Water Supply',
      'Backup Power Inverter Ready',
      '24/7 Manned Gatehouse',
      'Detached Staff Quarters (DSQ)',
      'Private Backyard Garden',
      'Clubhouse & Walking Track',
    ],
    media: [
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 232000,
        sortOrder: 0,
        isCover: true,
        ...assertMediaSeo({
          alt_text:
            '4-bedroom contemporary townhouse exterior with paved parking off Kiambu Road, Kiambu',
          seo_title: 'Kiambu Road 4-Bedroom Gated Townhouse Exterior View',
          seo_description:
            'Exterior facade and private driveway of a verified 4-bedroom townhouse for sale in a gated estate off Kiambu Road.',
          seo_keywords: [
            'townhouse for sale Kiambu Road',
            '4 bedroom Kiambu townhouse',
          ],
        }),
      },
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 198000,
        sortOrder: 1,
        isCover: false,
        ...assertMediaSeo({
          alt_text:
            'Modern living and dining interior inside 4-bedroom Kiambu Road townhouse',
          seo_title: 'Kiambu Road Townhouse Living and Dining Interior',
          seo_description:
            'Natural-lit sitting room and dining area inside the newly completed 4-bedroom townhouse off Kiambu Road.',
          seo_keywords: [
            'Kiambu Road townhouse interior',
            'family home for sale Kiambu',
          ],
        }),
      },
    ],
    createdAt: '2026-11-26T11:00:00.000Z',
    updatedAt: '2026-12-01T08:15:00.000Z',
  },
  {
    id: '11111111-1111-4111-8111-111111111103',
    slug: '3-bedroom-apartment-denis-pritt-kilimani',
    title: '3-Bedroom All-En-Suite Apartment off Denis Pritt Road',
    listingType: 'sale',
    status: 'AVAILABLE',
    isFeatured: true,
    priceKes: 24500000,
    region: 'Nairobi',
    location: 'Kilimani',
    propertyType: 'Apartment',
    bedrooms: '3',
    bathrooms: 3,
    areaLabel: '210 sqm',
    titleType: 'Leasehold',
    yearBuilt: 2023,
    serviceCharge: 'KES 18,000 / month',
    parkingSpaces: 2,
    availabilityDate: 'Immediate',
    overview:
      'Spacious 210 sqm three-bedroom apartment with a self-contained DSQ on a quiet tree-lined street off Denis Pritt Road. Designed with a wide balcony overlooking mature greenery, semi-open fitted kitchen with laundry yard, visitor cloakroom, and high-speed lift access.',
    surroundings:
      'Walking distance to Yaya Centre, Adlife Plaza, State House Road access, and reputable schools and clinics in Kilimani and Kileleshwa.',
    seoTitle: '3-Bedroom Apartment for Sale in Kilimani, Nairobi | Apogee Realty Homes',
    seoDescription:
      '210 sqm 3-bedroom all-en-suite apartment with DSQ off Denis Pritt Road, Kilimani. KES 24.5M. Full backup generator, borehole, and 2 parking bays.',
    seoKeywords: [
      '3 bedroom apartment for sale Kilimani',
      'Denis Pritt Road apartments Nairobi',
      'Kilimani apartment with DSQ',
    ],
    amenities: [
      'High-Speed Lifts',
      'Full Backup Generator',
      'Borehole Water',
      'Equipped Gym',
      'Self-Contained DSQ',
      '24/7 CCTV & Intercom',
    ],
    media: [
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 224000,
        sortOrder: 0,
        isCover: true,
        ...assertMediaSeo({
          alt_text:
            'Modern residential apartment building facade in Kilimani off Denis Pritt Road, Nairobi',
          seo_title: 'Kilimani 3-Bedroom Apartment Development Exterior',
          seo_description:
            'Contemporary apartment facade off Denis Pritt Road in Kilimani, Nairobi, featuring private balconies and secure basement parking.',
          seo_keywords: [
            'apartment for sale Kilimani',
            'Denis Pritt Road Nairobi property',
          ],
        }),
      },
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 186000,
        sortOrder: 1,
        isCover: false,
        ...assertMediaSeo({
          alt_text:
            'Sunlit open living room and balcony inside 3-bedroom Kilimani apartment',
          seo_title: 'Kilimani Apartment Living Space and Balcony View',
          seo_description:
            'Spacious interior living room with timber flooring and wide sliding glass doors in the 3-bedroom Kilimani apartment.',
          seo_keywords: [
            'Kilimani apartment interior',
            '3 bedroom apartment Nairobi',
          ],
        }),
      },
    ],
    createdAt: '2026-11-24T14:20:00.000Z',
    updatedAt: '2026-11-30T12:00:00.000Z',
  },
  {
    id: '11111111-1111-4111-8111-111111111104',
    slug: '2-bedroom-apartment-for-rent-westlands',
    title: '2-Bedroom Modern Apartment near Waiyaki Way, Westlands',
    listingType: 'rent',
    status: 'AVAILABLE',
    isFeatured: true,
    priceKes: 145000,
    region: 'Nairobi',
    location: 'Westlands',
    propertyType: 'Apartment',
    bedrooms: '2',
    bathrooms: 2,
    areaLabel: '135 sqm',
    titleType: 'Leasehold',
    yearBuilt: 2023,
    serviceCharge: 'Included in monthly rent',
    parkingSpaces: 2,
    availabilityDate: 'Immediate',
    overview:
      'Well-proportioned two-bedroom en-suite apartment positioned for professionals working in Westlands and along the Nairobi Expressway corridor. Includes an open fitted kitchen with Bosch appliances, utility balcony, solar water heating, and rooftop recreation terrace.',
    surroundings:
      'Minutes from Sarit Centre, Westgate Mall, Nairobi Expressway Westlands exit, and major corporate offices along Waiyaki Way and Ring Road.',
    seoTitle: '2-Bedroom Apartment for Rent in Westlands, Nairobi | Apogee Realty Homes',
    seoDescription:
      '135 sqm 2-bedroom en-suite apartment for rent in Westlands, Nairobi at KES 145,000/month inclusive of service charge. Available immediately.',
    seoKeywords: [
      '2 bedroom apartment for rent Westlands',
      'apartments near Sarit Centre Nairobi',
      'Westlands rental apartment',
    ],
    amenities: [
      'Service Charge Included',
      'Full Backup Generator',
      'Borehole & Water Filtration',
      'Rooftop Lounge & Gym',
      'High-Speed Fibre Ready',
      '24/7 Security & Access Control',
    ],
    media: [
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 241000,
        sortOrder: 0,
        isCover: true,
        ...assertMediaSeo({
          alt_text:
            'Contemporary 2-bedroom apartment residence in Westlands, Nairobi',
          seo_title: 'Westlands 2-Bedroom Rental Apartment Exterior',
          seo_description:
            'Modern residential tower and landscaped courtyard in Westlands, Nairobi, available for immediate monthly lease.',
          seo_keywords: [
            '2 bedroom apartment Westlands rent',
            'Westlands Nairobi residential block',
          ],
        }),
      },
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 192000,
        sortOrder: 1,
        isCover: false,
        ...assertMediaSeo({
          alt_text:
            'Bright sitting area and dining counter inside 2-bedroom Westlands apartment',
          seo_title: 'Westlands 2-Bedroom Apartment Living Area',
          seo_description:
            'Clean, well-lit living and dining interior inside the 135 sqm Westlands apartment.',
          seo_keywords: [
            'Westlands rental interior',
            '2 bedroom furnished-ready apartment Nairobi',
          ],
        }),
      },
    ],
    createdAt: '2026-11-22T09:30:00.000Z',
    updatedAt: '2026-11-29T16:10:00.000Z',
  },
  {
    id: '11111111-1111-4111-8111-111111111105',
    slug: '1-bedroom-apartment-for-rent-ruaka-limuru-road',
    title: '1-Bedroom Modern Apartment along Limuru Road, Ruaka',
    listingType: 'rent',
    status: 'AVAILABLE',
    isFeatured: false,
    priceKes: 48000,
    region: 'Kiambu',
    location: 'Ruaka',
    propertyType: 'Apartment',
    bedrooms: '1',
    bathrooms: 1,
    areaLabel: '68 sqm',
    titleType: 'Leasehold',
    yearBuilt: 2024,
    serviceCharge: 'Included in monthly rent',
    parkingSpaces: 1,
    availabilityDate: 'Immediate',
    overview:
      'Newly built one-bedroom apartment situated 200 metres off Limuru Road in Ruaka. Features an airy living room opening to a private balcony, fitted kitchenette with granite worktops, spacious bedroom with full-height wardrobes, and dedicated laundry area.',
    surroundings:
      'Five minutes from Two Rivers Mall and Rosslyn Riviera Mall, with direct public and private transit links toward Gigiri, Westlands, and Kiambu town.',
    seoTitle: '1-Bedroom Apartment for Rent in Ruaka, Kiambu | Apogee Realty Homes',
    seoDescription:
      '68 sqm 1-bedroom apartment for rent in Ruaka near Limuru Road at KES 48,000/month. Lift access, borehole water, and basement parking.',
    seoKeywords: [
      '1 bedroom apartment for rent Ruaka',
      'apartments near Two Rivers Mall',
      'Ruaka Kiambu rentals',
    ],
    amenities: [
      'Passenger Lift',
      'Borehole Water',
      'Backup Generator for Common Areas',
      'Basement Parking',
      'CCTV Surveillance',
    ],
    media: [
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 189000,
        sortOrder: 0,
        isCover: true,
        ...assertMediaSeo({
          alt_text:
            'Bright 1-bedroom apartment living room and balcony in Ruaka, Kiambu',
          seo_title: 'Ruaka 1-Bedroom Rental Apartment Interior',
          seo_description:
            'Clean modern living room in a 68 sqm 1-bedroom apartment for rent off Limuru Road in Ruaka, Kiambu.',
          seo_keywords: [
            '1 bedroom apartment Ruaka',
            'Ruaka rental near Limuru Road',
          ],
        }),
      },
    ],
    createdAt: '2026-11-20T10:00:00.000Z',
    updatedAt: '2026-11-28T11:45:00.000Z',
  },
  {
    id: '11111111-1111-4111-8111-111111111106',
    slug: '1-acre-residential-land-tigoni-kiambu',
    title: '1-Acre Red-Soil Residential Plot in Tigoni',
    listingType: 'sale',
    status: 'AVAILABLE',
    isFeatured: false,
    priceKes: 42000000,
    region: 'Kiambu',
    location: 'Tigoni',
    propertyType: 'Land',
    bedrooms: 'N/A',
    bathrooms: 0,
    areaLabel: '1.0 Acre',
    titleType: 'Freehold',
    yearBuilt: null,
    serviceCharge: 'None',
    parkingSpaces: 0,
    availabilityDate: 'Immediate',
    overview:
      'Gently sloping one-acre parcel with rich red soil, mature indigenous trees, and an existing perimeter hedge in serene Tigoni. Ready freehold title deed available for advocate due diligence, ideal for a private country residence or boutique hospitality retreat.',
    surroundings:
      'Located along a tarmac access road minutes from Limuru Country Club, Kentmere Club, and Tigoni tea estates, roughly 30 minutes from Westlands via Limuru Road.',
    seoTitle: '1-Acre Residential Land for Sale in Tigoni, Kiambu | Apogee Realty Homes',
    seoDescription:
      'Verified 1-acre freehold red-soil residential plot for sale in Tigoni, Kiambu. KES 42M. Tarmac access, power and water on site.',
    seoKeywords: [
      '1 acre land for sale Tigoni',
      'Tigoni residential plot Kiambu',
      'freehold land Tigoni Kenya',
    ],
    amenities: [
      'Ready Freehold Title Deed',
      'Tarmac Road Frontage',
      'Three-Phase Power Nearby',
      'Piped Water Connection',
      'Perimeter Live Fence',
    ],
    media: [
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 274000,
        sortOrder: 0,
        isCover: true,
        ...assertMediaSeo({
          alt_text:
            'Green sloping 1-acre residential land parcel surrounded by mature trees in Tigoni, Kiambu',
          seo_title: 'Tigoni 1-Acre Residential Land Plot Overview',
          seo_description:
            'Expansive green 1-acre freehold residential plot with mature trees and serene views in Tigoni, Kiambu County.',
          seo_keywords: [
            'land for sale Tigoni Kiambu',
            '1 acre plot Tigoni',
          ],
        }),
      },
    ],
    createdAt: '2026-11-18T08:00:00.000Z',
    updatedAt: '2026-11-27T09:00:00.000Z',
  },
  {
    id: '11111111-1111-4111-8111-111111111107',
    slug: 'grade-a-office-suite-ring-road-westlands',
    title: 'Prime Office Suite along Ring Road Westlands',
    listingType: 'rent',
    status: 'AVAILABLE',
    isFeatured: false,
    priceKes: 260000,
    region: 'Nairobi',
    location: 'Westlands',
    propertyType: 'Commercial',
    bedrooms: 'N/A',
    bathrooms: 2,
    areaLabel: '2,100 sq ft',
    titleType: 'Leasehold',
    yearBuilt: 2021,
    serviceCharge: 'KES 35,000 / month',
    parkingSpaces: 4,
    availabilityDate: 'Immediate',
    overview:
      'Fitted 2,100 sq ft Grade-A commercial office suite featuring a reception area, glazed boardroom, two executive offices, open-plan workstation zone, private kitchenette, and dedicated server closet. Ideal for legal, advisory, technology, or NGO teams.',
    surroundings:
      'Central Westlands commercial node with direct access to Ring Road Westlands, Waiyaki Way, banking halls, and restaurant amenities.',
    seoTitle: '2,100 sq ft Office Space for Rent in Westlands, Nairobi | Apogee Realty Homes',
    seoDescription:
      'Fitted Grade-A office suite along Ring Road Westlands, Nairobi. 2,100 sq ft at KES 260,000/month with 4 parking bays and full backup power.',
    seoKeywords: [
      'office space for rent Westlands',
      'commercial property Westlands Nairobi',
      'fitted office Ring Road Westlands',
    ],
    amenities: [
      'Partitioned Boardroom & Offices',
      'Full Backup Generator',
      'Dual High-Speed Lifts',
      '24/7 Security & Biometric Lobby',
      '4 Reserved Parking Bays',
      'Fibre Optic Connectivity',
    ],
    media: [
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 208000,
        sortOrder: 0,
        isCover: true,
        ...assertMediaSeo({
          alt_text:
            'Fitted Grade-A commercial office interior and glass boardroom in Westlands, Nairobi',
          seo_title: 'Ring Road Westlands Commercial Office Suite Interior',
          seo_description:
            'Move-in ready 2,100 sq ft commercial office space with glass partitioning along Ring Road Westlands, Nairobi.',
          seo_keywords: [
            'commercial office Westlands Nairobi',
            'office to let Ring Road Westlands',
          ],
        }),
      },
    ],
    createdAt: '2026-11-15T13:15:00.000Z',
    updatedAt: '2026-11-26T15:00:00.000Z',
  },
  {
    id: '11111111-1111-4111-8111-111111111108',
    slug: '4-bedroom-townhouse-lavington-mall',
    title: '4-Bedroom Townhouse with Private Garden near Lavington Mall',
    listingType: 'sale',
    status: 'UNDER_OFFER',
    isFeatured: false,
    priceKes: 52000000,
    region: 'Nairobi',
    location: 'Lavington',
    propertyType: 'Townhouse',
    bedrooms: '4',
    bathrooms: 4,
    areaLabel: '340 sqm',
    titleType: 'Leasehold',
    yearBuilt: 2020,
    serviceCharge: 'KES 20,000 / month',
    parkingSpaces: 3,
    availabilityDate: 'Under Offer (Backup inquiries welcome)',
    overview:
      'Well-maintained four-bedroom townhouse in an exclusive eight-unit compound near Lavington Mall. Offers double-volume living area lighting, mahogany staircase, spacious kitchen with granite counters, private lawn, and two-room staff quarters.',
    surroundings:
      'Close to Lavington Mall, Braeburn School Gitanga Road, Jaffery Academy, and James Gichuru Road commercial corridor.',
    seoTitle: '4-Bedroom Townhouse in Lavington, Nairobi | Apogee Realty Homes',
    seoDescription:
      '340 sqm 4-bedroom townhouse with private garden near Lavington Mall, Nairobi. KES 52M. Currently Under Offer — contact us for similar mandates.',
    seoKeywords: [
      '4 bedroom townhouse Lavington',
      'Lavington Mall houses for sale',
      'Nairobi townhouse gated court',
    ],
    amenities: [
      '8-Unit Boutique Compound',
      'Private Garden',
      'Full Backup Generator',
      'Solar Water Heating',
      'Staff Quarters (DSQ)',
      '24/7 Manned Security',
    ],
    media: [
      {
        mediaType: 'image',
        url: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1600&q=80&fm=webp',
        width: 1600,
        height: 1067,
        fileSizeBytes: 229000,
        sortOrder: 0,
        isCover: true,
        ...assertMediaSeo({
          alt_text:
            '4-bedroom stone-and-render townhouse with garden near Lavington Mall, Nairobi',
          seo_title: 'Lavington 4-Bedroom Townhouse Exterior and Garden',
          seo_description:
            'Four-bedroom townhouse inside an eight-unit gated court near Lavington Mall in Nairobi.',
          seo_keywords: [
            'Lavington townhouse Nairobi',
            '4 bedroom home Lavington',
          ],
        }),
      },
    ],
    createdAt: '2026-11-10T10:00:00.000Z',
    updatedAt: '2026-11-29T10:00:00.000Z',
  },
];

export const SEED_PROPERTY_DEFINITIONS: SeedPropertyDefinition[] = RAW_SEED_PROPERTIES;

export const SEED_PROPERTIES: Property[] = RAW_SEED_PROPERTIES.map((item) => ({
  id: item.id,
  slug: item.slug,
  title: item.title,
  listingType: item.listingType,
  status: item.status ?? 'AVAILABLE',
  isFeatured: Boolean(item.isFeatured),
  priceKes: item.priceKes,
  region: item.region,
  location: item.location,
  propertyType: item.propertyType,
  bedrooms: item.bedrooms,
  bathrooms: item.bathrooms,
  areaLabel: item.areaLabel,
  titleType: item.titleType,
  yearBuilt: item.yearBuilt ?? null,
  serviceCharge: item.serviceCharge ?? 'None',
  parkingSpaces: item.parkingSpaces ?? 0,
  availabilityDate: item.availabilityDate ?? 'Immediate',
  overview: item.overview,
  surroundings: item.surroundings,
  seoTitle: item.seoTitle ?? null,
  seoDescription: item.seoDescription ?? null,
  seoKeywords: item.seoKeywords ?? [],
  amenities: item.amenities ?? [],
  media: item.media.map((m, idx) => ({
    id: `${item.id}-media-${idx + 1}`,
    propertyId: item.id,
    mediaType: m.mediaType,
    url: m.url,
    thumbnailUrl: m.thumbnailUrl ?? null,
    alt_text: m.alt_text,
    seo_title: m.seo_title,
    seo_description: m.seo_description,
    seo_keywords: m.seo_keywords,
    width: m.width ?? null,
    height: m.height ?? null,
    fileSizeBytes: m.fileSizeBytes,
    sortOrder: m.sortOrder ?? idx,
    isCover: m.isCover ?? idx === 0,
    createdAt: item.createdAt,
  })),
  createdAt: item.createdAt,
  updatedAt: item.updatedAt,
}));
