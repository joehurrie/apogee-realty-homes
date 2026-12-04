# AGENTS.md — Apogee Realty Homes

## 1. Product Overview
Apogee Realty Homes is a responsive real estate web platform focused on property and project display, property discovery, lead capture, and internal admin management.

- **Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide React
- **Primary Audience:** Homebuyers, tenants, and property landlords/investors
- **Tone & Copy Standard:** Clear, accessible, jargon-free language across all UI copy and form labels

---

## 2. Page Architecture (12-Page Scope)
1. `/` — **Home:** Storytelling landing page with hero section, smart search bar, featured listings and projects, service highlights, trust indicators, and conversion CTAs.
2. `/properties` — **Properties & Projects Catalog:** Filterable showcase of properties and projects with multi-criteria filtering (location, price range, bedrooms, property/project type, amenities, availability status).
3. `/properties/[slug]` — **Dedicated Property / Project Detail Page:** Dynamic route with high-resolution gallery, video tour embed, specs, neighbourhood info, status badge, shortlist toggle, and direct viewing/inquiry form.
4. `/shortlist` — **Shortlist & Comparison View:** Side-by-side comparison of up to 3 saved listings with one-tap WhatsApp sharing.
5. `/property-management` — **Property Management:** Service overview page with landlord inquiry flow.
6. `/consultations` — **Real Estate Consultations:** Advisory service page with investor/buyer consultation booking form (captures budget, preferred location, and timeline).
7. `/book-viewing` — **Site Viewing Scheduler:** Dedicated flow for scheduling physical or virtual property or project visits.
8. `/about` — **About Apogee:** Company story, leadership profile, and value proposition.
9. `/contact` — **Contact:** General inquiry form, office contact details, direct click-to-call, and floating WhatsApp trigger.
10. `/faq` — **FAQs:** Categorized buyer, tenant, and landlord frequently asked questions.
11. `/privacy` & `/terms` — **Legal Pages:** Privacy policy and terms of service (counts as 2 pages).
12. `/admin` (Protected) — **Admin Management Portal:** Authenticated internal dashboard for creating, updating, toggling status/featured flags, and removing listings and projects, plus viewing incoming leads.

*(Note: `/maintenance` serves as a temporary route controlled by environment variables during development.)*

---

## 3. Core Functionalities & Business Logic

### A. Admin Capabilities & Content Display
- Protected `/admin` portal for authorized team/admin users to manage property and project listings (`create`, `read`, `update`, `delete`) and review submitted inquiries/viewing requests.
- **Availability Statuses:** Every listing must support a single active status enum: `AVAILABLE`, `UNDER_OFFER`, `SOLD`, `RENTED`.
- **Featured Flag:** Boolean `isFeatured` toggle to highlight priority properties and projects on the homepage.
- **Media Handling:** Support multiple images per listing plus optional video walkthrough URL, optimized for fast loading within a 2 GB total storage budget.

### B. Property Discovery, Shortlisting & Comparison
- Multi-filter search and discovery tools shared across the homepage and `/properties`.
- Persist shortlisted listing IDs client-side (`localStorage` + React state) so visitors can save options without creating an account.
- Allow users to compare up to **3 listings side by side** across price, location, bedrooms, bathrooms, size, amenities, and availability status.
- Include a **Share via WhatsApp** button that formats shortlisted titles, prices, and direct links into a pre-filled `https://wa.me/` message.

### C. Lead Capture Flows
- Dedicated, intent-specific inquiry forms:
  1. **Site Viewing Request** (linked to specific listing + preferred date/time).
  2. **Landlord Property Management Inquiry** (property location, unit count, management needs).
  3. **Buyer/Investor Consultation** (budget range, target area, purchase timeline).

### D. 24/7 AI Chat Assistant
- Persistent floating chat widget available across public pages.
- Grounded in Apogee's active listings, services, and FAQs to answer visitor questions, surface relevant properties/projects, and capture lead contact details (name, phone/WhatsApp, email, inquiry summary).

### E. Search & AI Discoverability (Technical SEO & Structured Data)
- Dynamic `generateMetadata` (title, description, Open Graph tags) on every page and detail route.
- JSON-LD structured data (`RealEstateAgent` on global/about pages; `RealEstateListing` / `Residence` schema on `/properties/[slug]`) so search engines and AI search tools can index listings accurately.
- Automated `sitemap.ts` and `robots.ts` excluding `/admin` and `/maintenance`.

---

## 4. Directory Structure
```text
src/
├── middleware.ts              # Handles NEXT_PUBLIC_MAINTENANCE_MODE gate
├── app/
│   ├── layout.tsx             # Global fonts, metadata, Navbar, Footer, Chat & Shortlist providers
│   ├── page.tsx               # Storytelling landing page
│   ├── maintenance/page.tsx   # Under-development countdown screen
│   ├── properties/
│   │   ├── page.tsx           # Filterable property & project catalog
│   │   └── [slug]/page.tsx    # Individual property/project page + JSON-LD schema
│   ├── shortlist/page.tsx     # Side-by-side comparison & WhatsApp share
│   ├── property-management/page.tsx
│   ├── consultations/page.tsx
│   ├── book-viewing/page.tsx
│   ├── about/page.tsx
│   ├── contact/page.tsx
│   ├── faq/page.tsx
│   ├── admin/                 # Protected admin dashboard & lead viewer
│   └── api/                   # Route handlers for listings, inquiries, and AI chat
├── components/
│   ├── ui/                    # Reusable buttons, badges, inputs, modals
│   ├── layout/                # Navbar, Footer, WhatsApp floating button
│   ├── properties/            # PropertyCard, FilterBar, CompareDrawer, StatusBadge
│   ├── forms/                 # ViewingForm, LandlordForm, ConsultationForm
│   └── chat/                  # AI Chat Assistant widget
├── lib/
│   ├── db.ts                  # Database client & queries
│   ├── schema.ts              # JSON-LD structured data generators
│   └── whatsapp.ts            # WhatsApp deep-link & shortlist formatter
└── types/
    └── property.ts            # TypeScript interfaces & status enums

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
