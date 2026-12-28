### 2. `.agents/IMPLEMENTATION_PLAN.md`

```markdown
# IMPLEMENTATION_PLAN.md — Step-by-Step Build Execution Plan

Execute one phase per turn. At the end of each phase, summarize created/modified files and verify zero TypeScript or build errors before proceeding.

## Phase 1: Neon PostgreSQL Schema, Types & Media SEO Helpers
- Read `AGENTS.md` and `.agents/01-data-and-backend.md`.
- Create `src/types/property.ts` (`PropertyStatus`, `ListingType`, `PropertyType`, `BedroomOption`, `PropertyMedia`, `Property`, `FilterState`, `ClientLead`, `ChatSession`).
- Create `src/lib/db.ts` connecting to Neon PostgreSQL (`DATABASE_URL`), plus SQL migration/init scripts for `properties`, `property_media`, `property_amenities`, `chat_sessions`, `chat_messages`, and `client_leads`.
- Create `src/lib/media-seo.ts` enforcing compression targets (within the 2 GB budget) and mandatory media SEO fields (`alt_text`, `seo_title`, `seo_description`, `seo_keywords`).
- Seed initial sample listings across Nairobi and Kiambu sub-markets with full SEO-tagged image/video records.
- **Gate:** `npx tsc --noEmit` passes cleanly.

## Phase 2: Editorial Design Tokens & Motion Primitives
- Read `AGENTS.md`, `.agents/04-design-and-motion.md`, and `.agents/reference/inspiration.html`.
- Configure `Cormorant Garamond`, `Inter`, and `Montserrat` in `src/app/layout.tsx` and Tailwind theme tokens (`#F9F8F6` cream surface, `#0a0a0a` / `#050505` / `zinc-950` dark sections).
- Create reusable motion primitives in `src/components/ui/` (`CurtainReveal`, `SplitReveal`, `FadeUp`, `ParallaxImage`, `LocationMarquee`, `SectionRule`) with `IntersectionObserver` triggers and `prefers-reduced-motion` support.
- **Gate:** Motion components render cleanly with zero hydration warnings.

## Phase 3: Global Shell, Middleware & Technical SEO
- Read `.agents/05-global-shell-and-legal.md` and `.agents/02-page-copy-and-seo.md` (Global SEO Defaults).
- Implement `src/middleware.ts` for `NEXT_PUBLIC_MAINTENANCE_MODE` routing to `/maintenance`.
- Build `Navbar` (with live Shortlist counter and **Book a Viewing** CTA), `Footer`, and persistent floating WhatsApp button.
- Implement `src/lib/schema.ts` (`RealEstateAgent`, `Organization`, `LocalBusiness`, `RealEstateListing`, `ImageObject`, `VideoObject`, `FAQPage`), `src/app/sitemap.ts`, and `src/app/robots.ts`.
- **Gate:** Global shell renders across all routes; `sitemap.xml` and `robots.txt` exclude `/admin` and `/maintenance`.

## Phase 4: Catalog (`/properties`), Detail (`/properties/[slug]`) & Shortlist (`/shortlist`)
- Read `.agents/02-page-copy-and-seo.md` (Sections 2–4) and `.agents/03-features-and-chat-agent.md` (Discovery & Shortlist).
- Build `/properties` with grouped Nairobi/Kiambu location filters, Sale/Rent KES budget toggle, property type, bedrooms, status filter, sorting, and empty-state WhatsApp brief CTA.
- Build `/properties/[slug]` with high-resolution image gallery + video tour player (rendering `alt_text`, `seo_title`, `seo_description`, and `ImageObject`/`VideoObject` JSON-LD), status badge, comparison specs, and intent CTAs.
- Build `/shortlist` (`noindex`) supporting up to 3 saved listings in `localStorage`, side-by-side comparison table, and one-tap WhatsApp share via `src/lib/whatsapp.ts`.
- **Gate:** Filtering, 3-listing cap, media SEO attributes, and WhatsApp share strings work end-to-end.

## Phase 5: Home (`/`) & Secondary Public Pages
- Read `.agents/02-page-copy-and-seo.md` (Sections 1 and 5–11) and `.agents/04-design-and-motion.md`.
- Build `/`, `/property-management`, `/consultations`, `/book-viewing`, `/about`, `/contact`, `/faq` (`FAQPage` schema), `/privacy`, `/terms`, and `/maintenance` using exact approved copy and trust signals.
- **Gate:** Every heading, subheading, paragraph, and CTA matches `.agents/02-page-copy-and-seo.md`.

## Phase 6: AI Chat Agent, Lead Forms & Protected `/admin` Portal
- Read `.agents/01-data-and-backend.md` and `.agents/03-features-and-chat-agent.md`.
- Implement `/api/chat` with persistent Neon `chat_sessions` / `chat_messages`, context memory, grounded Q&A, and structured client lead capture into `client_leads`.
- Implement validated inquiry/viewing/management/consultation forms (`+254` Kenyan phone format, future-date check on `/book-viewing`) saving to Neon PostgreSQL.
- Build protected `/admin` portal for listing CRUD, `status` (`AVAILABLE`, `UNDER_OFFER`, `SOLD`, `RENTED`) and `isFeatured` toggles, image/video upload with mandatory SEO label/description/keywords fields, storage budget indicator (`2 GB`), and incoming lead review.
- **Gate:** `npm run build` succeeds with zero errors.