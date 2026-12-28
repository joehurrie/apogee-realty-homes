# 05 — Global Shell, Maintenance Gate, Legal & Accessibility

## Top Navigation Bar (`src/components/layout/Navbar.tsx`)
- Brand link: `Apogee Realty Homes` (`/`)
- Links: `Home` (`/`) | `Properties` (`/properties`) | `Property Management` (`/property-management`) | `Consultations` (`/consultations`) | `About Us` (`/about`) | `Contact` (`/contact`)
- `Shortlist (Counter)` (`/shortlist`) displaying live saved count (`0`–`3`)
- Primary Button: **Book a Viewing** (`/book-viewing`)
- Mobile navigation drawer for smaller screens.

## Footer (`src/components/layout/Footer.tsx`)
- **Brand Summary:** `Apogee Realty Homes handles property sales, lettings, advisory, and management across Nairobi and Kiambu—connecting buyers, tenants, and landlords with verified listings and clear transaction processes.`
- **Contact Strip:** `Kiambu & Nairobi, Kenya | +254 721 426 508 | info@apogeerealtyhomes.co.ke`
- **Navigation Links:** Include `/faq`, `/privacy`, and `/terms`.

## Floating Conversion Triggers
- **WhatsApp Floating Button:** Persistent bottom-right trigger (`https://wa.me/254721426508?text=...`) with default message: `"Hi Apogee Realty Homes, I'd like to enquire about a property."`
- **24/7 AI Chat Widget:** Positioned cleanly alongside/above the WhatsApp trigger without overlapping mobile navigation or form submit buttons.

## Maintenance Mode (`src/middleware.ts` + `/maintenance`)
- When `process.env.NEXT_PUBLIC_MAINTENANCE_MODE === 'true'`, redirect public routes to `/maintenance` while allowing `/admin`, `/api`, and static assets (`_next`, `favicon.ico`) to remain accessible.

## Accessibility & Compliance
- **Images & Videos:** Every media element renders its stored `alt_text` and `seo_title`; decorative dividers use `aria-hidden="true"`.
- **Forms:** Every input has a visible `<label>` and accessible error feedback (`aria-invalid`, `aria-describedby`).
- **Privacy & Data Protection:** `/privacy` discloses storage of inquiry, viewing, and chat session records in Neon PostgreSQL for responding to client requests.