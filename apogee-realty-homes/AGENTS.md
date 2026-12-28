# AGENTS.md — Apogee Realty Homes

## 1. Product Overview
Apogee Realty Homes is a responsive real estate web platform focused on property and project display, property discovery, lead capture, and internal admin management across Nairobi and Kiambu, Kenya.

- **Stack:** Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide React, Neon PostgreSQL
- **Prepared by:** NGAZI Digital Lab
- **Official Contact Details:**
  - Phone / WhatsApp: `+254 721 426 508`
  - Email: `info@apogeerealtyhomes.co.ke`
  - Locations: `Kiambu & Nairobi, Kenya`
- **Primary Audience:** Homebuyers, tenants, and property landlords/investors
- **Tone & Copy Standard:** Clear, accessible, jargon-free language across all UI copy and form labels

---

## 2. Specification Hierarchy & Folder Rules
Keep all agent specifications inside `.agents/` and keep `src/` strictly for application code.
1. **Copy, Routes, SEO & Microcopy (`.agents/02-page-copy-and-seo.md` & `.agents/05-global-shell-and-legal.md`):** Use approved strings verbatim. Never copy placeholder text, foreign locations (`Mumbai`, `Bandra`, etc.), currencies (`₹`), or brand names (`Raivat`) from `.agents/reference/inspiration.html`.
2. **Backend, Database & Media SEO (`.agents/01-data-and-backend.md`):** Follow the Neon PostgreSQL schema, 2 GB storage optimization rules, and mandatory media SEO metadata (`alt_text`, `seo_title`, `seo_description`, `seo_keywords`).
3. **Features, Chat Agent & Admin Portal (`.agents/03-features-and-chat-agent.md`):** Follow exact rules for filtering, 3-item shortlist, forms, context-aware AI chat lead capture, and `/admin`.
4. **Visual System & Motion (`.agents/04-design-and-motion.md` & `.agents/reference/inspiration.html`):** Adapt layout rhythm, typography, color contrast, and scroll/curtain motion patterns.
5. **Execution Sequence (`.agents/IMPLEMENTATION_PLAN.md`):** Execute one phase at a time and verify builds before advancing.

---

## 3. Non-Negotiable Guardrails
- **Media & Element SEO Enforcement:** Every uploaded image or video MUST store and render dedicated SEO labels (`alt_text`, `seo_title`, `seo_description`, and `seo_keywords`). Never render raw filenames as alt text or omit SEO tags on media, pages, or JSON-LD schemas.
- **No Fabricated Claims:** Preserve unconfirmed placeholders (such as Estate Agents Registration Board status, team profiles, and client testimonials) until real data is provided.
- **Accessibility & Motion:** Meet WCAG 2.1 AA contrast and form labeling, and respect `prefers-reduced-motion: reduce`.
- **Scope Discipline:** Defer Phase 2 features (such as a Swahili language toggle) unless explicitly instructed.

---

## 4. Page Architecture (12-Page Scope + Maintenance)
1. `/` — **Home:** Storytelling landing page with hero section, smart search bar, featured listings and projects, service highlights, trust indicators, and conversion CTAs.
2. `/properties` — **Properties & Projects Catalog:** Filterable showcase of properties and projects with multi-criteria filtering (location, price range, bedrooms, property/project type, amenities, availability status).
3. `/properties/[slug]` — **Dedicated Property / Project Detail Page:** Dynamic route with high-resolution gallery, video tour embed, specs, neighbourhood info, status badge, shortlist toggle, and direct viewing/inquiry form.
4. `/shortlist` — **Shortlist & Comparison View:** Side-by-side comparison of up to 3 saved listings with one-tap WhatsApp sharing (`noindex`).
5. `/property-management` — **Property Management:** Service overview page with landlord inquiry flow.
6. `/consultations` — **Real Estate Consultations:** Advisory service page with investor/buyer consultation booking form (captures budget, preferred location, and timeline).
7. `/book-viewing` — **Site Viewing Scheduler:** Dedicated flow for scheduling physical or virtual property or project visits.
8. `/about` — **About Apogee:** Company story, leadership profile, and value proposition.
9. `/contact` — **Contact:** General inquiry form, office contact details, direct click-to-call, and floating WhatsApp trigger.
10. `/faq` — **FAQs:** Categorized buyer, tenant, and landlord frequently asked questions.
11. `/privacy` & `/terms` — **Legal Pages:** Privacy policy and terms of service (counts as 2 pages).
12. `/admin` (Protected) — **Admin Management Portal:** Authenticated internal dashboard for creating, updating, toggling status/featured flags, uploading SEO-tagged media, and removing listings and projects, plus viewing incoming leads.

*(Note: `/maintenance` serves as a temporary route controlled by `NEXT_PUBLIC_MAINTENANCE_MODE` in `src/middleware.ts`.)*

---

## 5. Directory Structure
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
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   ├── admin/                 # Protected admin dashboard & lead viewer
│   ├── sitemap.ts             # Dynamic sitemap excluding /admin & /maintenance
│   ├── robots.ts              # Robots rules excluding /admin & /maintenance
│   └── api/                   # Route handlers for listings, media, inquiries, and AI chat
├── components/
│   ├── ui/                    # Reusable buttons, badges, inputs, modals, motion primitives
│   ├── layout/                # Navbar, Footer, WhatsApp floating button
│   ├── properties/            # PropertyCard, FilterBar, MediaGallery, CompareDrawer, StatusBadge
│   ├── forms/                 # ViewingForm, LandlordForm, ConsultationForm, ContactForm
│   └── chat/                  # AI Chat Assistant widget
├── lib/
│   ├── db.ts                  # Neon PostgreSQL client & typed queries
│   ├── media-seo.ts           # Image compression (AVIF/WebP) & SEO metadata helpers
│   ├── schema.ts              # JSON-LD structured data generators
│   └── whatsapp.ts            # WhatsApp deep-link & shortlist formatter
└── types/
    └── property.ts            # TypeScript interfaces, media SEO types & status enums

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
