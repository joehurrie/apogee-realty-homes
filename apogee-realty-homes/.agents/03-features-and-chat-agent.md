# 03 — Core Features, 24/7 AI Chat Assistant & Admin Portal

## 1. Discovery, Filtering & Shortlist
- **Multi-Facet Filtering (`/`, `/properties`):** Filter by `region` (`Nairobi` / `Kiambu`), `location` (grouped sub-markets), `listingType` (`sale` / `rent`), dynamic KES `budget` band, `propertyType`, `bedrooms`, `amenities`, and `status` (`AVAILABLE`, `UNDER_OFFER`, `SOLD`, `RENTED`). Sort by `Newest`, `Price (Low–High)`, and `Price (High–Low)`.
- **Shortlist (`localStorage` + React Context):**
  - Store up to **3 property IDs/slugs** without requiring login.
  - Display live count in the Top Navigation Bar.
  - Enforce max 3 items with a clear message if a 4th is clicked.
  - `/shortlist` compares saved properties side-by-side across `Price/Rent`, `Location`, `Bedrooms`, `Bathrooms`, `Floor Area/Plot`, `Title Type`, `Service Charge`, `Parking`, `Availability Status`, and `Availability Date`.
  - **Share via WhatsApp (`src/lib/whatsapp.ts`):** Formats saved titles, KES prices, and full property URLs into a prefilled `https://wa.me/254721426508?text=...` message.

## 2. Lead Capture Forms & Validation
- All forms (`/book-viewing`, `/property-management`, `/consultations`, `/contact`) submit via API routes to Neon PostgreSQL (`client_leads`).
- **Phone Validation:** Accept Kenyan numbers (`+254...` or `07...` / `01...`) and normalize to `+254XXXXXXXXX`.
- **Date Validation (`/book-viewing`):** Reject past dates; require today or a future date.
- **Query Param Prefill:** `/book-viewing?property=[slug]` pre-selects the property in the dropdown and populates the WhatsApp fallback link.

## 3. Context-Aware 24/7 AI Chat Assistant (`src/components/chat/` + `/api/chat`)
- **Persistent Session & Memory:**
  - Generate a `visitor_token` stored in `localStorage` and synced to `chat_sessions` in Neon PostgreSQL.
  - Reload prior `chat_messages` and `saved_context` (`JSONB`) on page navigation or refresh so the visitor never loses conversation state.
- **Grounded Knowledge & Property Matching:**
  - System context includes Apogee's services, FAQs, contact details, and live queries against `properties` in Neon PostgreSQL so the assistant can recommend matching listings with clickable `/properties/[slug]` links.
- **Progressive Client Info Gathering & Backend Persistence:**
  - During conversation, extract user preferences (location, budget, bedrooms, buy/rent/landlord/consultation intent) into `chat_sessions.saved_context`.
  - When the visitor expresses interest in a property, viewing, valuation, or advisory, politely ask for their **Name**, **Phone/WhatsApp number**, and optional **Email** so the team can follow up.
  - Once valid contact details + intent are provided, invoke a structured server action/tool call to validate and insert a record into `client_leads` (`source = 'chat_agent'`) linked to `session_id`, and confirm to the user that their details have been logged for the Apogee team.

## 4. Protected Admin Management Portal (`/admin`)
- **Authentication:** Gate `/admin` and `/api/admin/*` behind secure admin session/password authentication.
- **Property & Project CRUD:**
  - Create, edit, and delete listings/projects.
  - Quick one-click toggles in the listing table for `status` (`AVAILABLE`, `UNDER_OFFER`, `SOLD`, `RENTED`) and `isFeatured`.
- **Media Uploader with Mandatory SEO Fields:**
  - Upload multiple images (auto-optimized to AVIF/WebP within the 2 GB budget) and optional walkthrough video URLs/clips.
  - Require `alt_text`, `seo_title`, `seo_description`, and `seo_keywords` for every media item before saving, with an "Auto-fill SEO suggestions from property details" helper button.
  - Display total storage used out of `2.0 GB`.
- **Incoming Leads & Inquiries Inbox:**
  - View, filter (by `source`: Chat Agent, Site Viewing, Property Management, Consultation, Contact), and export/follow up on `client_leads` stored in Neon PostgreSQL.