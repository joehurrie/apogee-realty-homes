---

### 4. `.agents/02-page-copy-and-seo.md`

```markdown
# 02 — Approved Page Copy, Metadata & Structured Data

Use the exact headings, subheadings, body copy, and messages below. Do not alter approved copy.

## Global SEO & Structured Data Rules
- **Title Pattern:** `[Page Name] | Apogee Realty Homes — Nairobi & Kiambu`
- **Meta Description Pattern:** 150–160 characters, location-led, action-oriented.
- **Page & Media Keywords:** Every route's `generateMetadata` must populate `title`, `description`, `keywords`, and Open Graph `images` (using the cover media's `url`, `width`, `height`, and `alt_text`).
- **JSON-LD (`src/lib/schema.ts`):**
  - Global / About: `RealEstateAgent` + `Organization` + `LocalBusiness`
  - `/properties/[slug]`: `RealEstateListing` / `Residence` embedding `ImageObject[]` (`url`, `name` = `seo_title`, `description` = `seo_description`, `keywords` = `seo_keywords`) and `VideoObject` (when a video tour exists)
  - `/faq`: `FAQPage`

---

## 1. Home Page (`/`)
- **Meta Title:** `Verified Property for Sale & Rent in Nairobi & Kiambu | Apogee Realty Homes`
- **Meta Description:** `Browse verified homes, land, and commercial property in Nairobi and Kiambu. Accurate availability, clear pricing, direct site viewings. Book today.`
- **Target Keywords:** `property for sale Nairobi, houses for rent Kiambu, verified listings Kenya, apartments Ruaka, land for sale Kiambu Road`
- **Hero H1:** `Buy, Rent, or Invest in Nairobi & Kiambu Real Estate`
- **Hero Subheading:** `Browse verified homes, land, and commercial spaces with accurate availability statuses, clear pricing, and direct site viewings.`
- **Primary CTA:** `Browse Properties`
- **Secondary CTA:** `Book a Consultation`
- **Interactive Search Bar Prompt:** `Location (e.g., Kilimani, Westlands, Ruaka, Kiambu Road) | Property Type | Bedrooms | Budget`
- **Featured Properties H2:** `Featured Listings`
- **Featured Properties Subheading:** `Active properties currently on the market in Nairobi and Kiambu.`
- **Featured Properties Body:** `Every listing shows its current market status—Available, Under Offer, Sold, or Rented—alongside core specifications, pricing, and location details. Save up to three properties to compare side by side or book an on-site viewing directly.`
- **Core Services H2:** `How We Work With Buyers, Tenants, and Landlords`
- **Core Services Subheading:** `Direct support across sales, lettings, property management, and pre-purchase due diligence.`
- **Service Pillar 1 — Property Sales & Lettings:** `Residential apartments, townhouses, standalone homes, land, and commercial units listed with verified ownership details and current market pricing.`
- **Service Pillar 2 — Property Management:** `Day-to-day oversight for residential and commercial landlords, covering tenant vetting, lease execution, rent collection, and maintenance coordination.`
- **Service Pillar 3 — Real Estate Consultations:** `Practical advisory on pricing, rental yields, title verification steps, and off-plan risk assessment before you commit capital.`
- **Why Work With Us H2:** `Straightforward Transactions Without the Runaround`
- **Why Work With Us Body:** `Real estate deals in Nairobi and Kiambu stall when listings are outdated, pricing is unclear, or titles are unverified. At Apogee Realty Homes, we keep property statuses current, confirm key documentation upfront, and coordinate directly between buyers, tenants, landlords, and advocates from viewing to handover.`
- **Trust Signals Strip H3:** `Why Clients Choose Us`
- **Trust Signals Content:** `Registration status (Estate Agents Registration Board, pending confirmation) | Verified mandates only | Response within working hours | WhatsApp-first communication.`
- **Bottom Banner H2:** `Looking to Buy, Rent, or List a Property?`
- **Bottom Banner Subheading:** `Reach out directly to schedule a viewing or discuss your requirements with our team.`
- **Bottom Banner Buttons:** `Schedule a Viewing` | `Message on WhatsApp` (prefilled: `"Hi Apogee Realty Homes, I'd like to discuss a property."`)

---

## 2. Properties & Projects Catalog (`/properties`)
- **Meta Title:** `Available Properties & Developments in Nairobi & Kiambu | Apogee Realty Homes`
- **Meta Description:** `Filter active residential, commercial, and land listings across Nairobi and Kiambu by location, budget, bedrooms, and availability status.`
- **Target Keywords:** `houses for sale Nairobi, apartments for rent Kiambu, commercial property Nairobi, land for sale Kiambu`
- **Main Heading (H1):** `Available Properties & Developments`
- **Subheading:** `Filter active residential, commercial, and land listings across Nairobi and Kiambu.`
- **Intro Paragraph:** `Narrow your search by location, budget, bedroom count, property type, or availability status. Add up to three listings to your shortlist to compare specifications side by side or send the list via WhatsApp to family, partners, or your financier.`
- **Empty State Heading (H3):** `No Matching Listings Right Now`
- **Empty State Body:** `Some properties are sold or leased off-market before being published. Share your exact location, property type, and budget with us, and we will check active mandates that fit your brief.`
- **Empty State CTAs:** `Send Your Brief on WhatsApp` (prefilled with active filter selections) | `Book a Consultation`

---

## 3. Individual Property / Project Detail Page (`/properties/[slug]`)
- **Meta Title:** `[Property Title] — [Location] | Apogee Realty Homes`
- **Meta Description:** `[Dynamic summary, e.g., "4-bedroom all-en-suite townhouse off Kiambu Road. KES 28M. Available now. View specs, amenities, and book a site viewing."]`
- **Status Badge:** `Available` | `Under Offer` | `Sold` | `Rented` (mapped from `AVAILABLE` | `UNDER_OFFER` | `SOLD` | `RENTED`)
- **Key Specs Bar:** `Asking Price / Monthly Rent | Location | Bedrooms | Bathrooms | Floor Area / Plot Size`
- **Comparison / Full Specs:** `Title Type | Year Built | Service Charge | Parking Spaces | Availability Date`
- **Overview Heading (H2):** `Property Details`
- **Amenities Heading (H2):** `Features & Utilities`
- **Location Heading (H2):** `Access & Surrounding Infrastructure`
- **Sidebar / Action Card Heading (H3):** `Arrange a Viewing or Request Details`
- **Sidebar Copy:** `Book an in-person inspection or live video walkthrough, or save this listing to compare against your other options.`
- **Action Buttons:** `Book a Site Viewing` | `Save to Shortlist` | `Share on WhatsApp` (prefilled: `"Hi, I'm interested in [Property Title] at [Location]. Please share more details."`)

---

## 4. Shortlist & Property Comparison (`/shortlist`)
- **Meta Title:** `Shortlisted Properties — Compare & Share | Apogee Realty Homes`
- **Meta Description:** `Compare up to three saved properties side by side—prices, locations, specs, and availability. Share your shortlist via WhatsApp in one tap.`
- **Robots:** `noindex`
- **Main Heading (H1):** `Shortlisted Properties`
- **Subheading:** `Compare up to three saved properties side by side before scheduling visits.`
- **Intro Paragraph:** `Review asking prices, locations, room counts, utilities, and current availability in one table. You can share your shortlist directly via WhatsApp in one tap.`
- **Primary Action Button:** `Share Shortlist via WhatsApp` (prefilled with all saved property titles, prices, and links)
- **Empty State Copy:** `Your shortlist is empty. Browse properties and tap "Save to Shortlist" to compare up to three listings.`

---

## 5. Property Management (`/property-management`)
- **Meta Title:** `Property Management Services in Nairobi & Kiambu | Apogee Realty Homes`
- **Meta Description:** `Structured tenant vetting, rent collection, inspections, and lease administration for landlords in Nairobi and Kiambu. Request a management proposal.`
- **Target Keywords:** `property management Nairobi, landlord services Kiambu, rent collection Kenya, tenant vetting Nairobi`
- **Main Heading (H1):** `Property Management Services`
- **Subheading:** `Structured tenant management, rent collection, and maintenance oversight for landlords in Nairobi and Kiambu.`
- **Intro Paragraph:** `Managing rental units takes consistent follow-up—from screening prospective tenants and tracking lease renewals to handling repairs and arrears. Apogee Realty Homes manages the operational workload and provides clear monthly financial reporting.`
- **Section Heading (H2):** `Scope of Management`
- **Tenant Vetting & Onboarding:** `Identity, income, and reference verification before lease signing and deposit collection.`
- **Rent Collection & Statements:** `Monthly rent follow-up, disbursement to your account, and itemized income and expense statements.`
- **Routine Inspections & Repairs:** `Periodic condition checks and vetted technician dispatch for plumbing, electrical, and structural upkeep, with landlord approval for major works.`
- **Lease Administration & Handovers:** `Tracking expiry dates, managing rent reviews, and conducting documented move-in and move-out inspections.`
- **Form Heading (H2):** `Enquire About Property Management`
- **Form Subheading:** `Share your property location, number of units, and current occupancy status, and we will outline our management terms and fees.`
- **Form Fields:** `Name | Phone | Email | Property Location | Number of Units | Current Occupancy | Notes`
- **Success Message:** `"Thank you. We've received your enquiry and will respond within one working day with management terms."`
- **Error Message:** `"Please complete the required fields and try again, or WhatsApp us directly on +254 721 426 508."`

---

## 6. Real Estate Consultations (`/consultations`)
- **Meta Title:** `Real Estate Advisory & Consultations in Nairobi & Kiambu | Apogee Realty Homes`
- **Meta Description:** `Practical advisory on property pricing, rental yields, title verification, and off-plan risk assessment before you commit capital.`
- **Target Keywords:** `real estate consultant Nairobi, rental yield advisory Kenya, property due diligence Kiambu`
- **Main Heading (H1):** `Real Estate Advisory & Consultations`
- **Subheading:** `Practical guidance on property acquisition, pricing, and rental returns in Nairobi and Kiambu.`
- **Intro Paragraph:** `Before signing a letter of offer or paying a deposit, it pays to check comparable market prices, expected rental yields, service charge obligations, and title status. Our advisory sessions help buyers, landowners, and investors make grounded decisions.`
- **Section Heading (H2):** `Areas We Cover`
- **Purchase & Off-Plan Assessment:** `Reviewing developer track records, payment schedules, completion timelines, and realistic resale or rental demand.`
- **Rental Yield & Pricing Benchmarks:** `Comparing asking prices against actual achieved rents and occupancy rates in your target zone.`
- **Transaction Process Guidance:** `Walking through standard Kenyan sale or lease steps—from letter of offer and search/due diligence with your advocate to completion and handover.`
- **Form Heading (H2):** `Schedule a Consultation`
- **Form Subheading:** `Share your target location, budget range, and timeline below so we can prepare relevant market data before we speak.`
- **Form Fields:** `Name | Phone | Email | Target Location | Budget Range | Timeline | Consultation Type (In-person / Virtual) | Notes`
- **Success Message:** `"Thank you. We'll confirm your consultation slot and share any prep materials before we speak."`

---

## 7. Book a Site Viewing (`/book-viewing`)
- **Meta Title:** `Book a Site Viewing or Virtual Walkthrough | Apogee Realty Homes`
- **Meta Description:** `Select a listing, choose your preferred date and time, and book an on-site visit or live video walkthrough. Confirmation and directions sent directly.`
- **Robots:** `index`
- **Main Heading (H1):** `Book a Site Viewing`
- **Subheading:** `Inspect a property in person or request a live video walkthrough.`
- **Intro Paragraph:** `Select the listing you want to inspect, pick your preferred date and time, and choose between an on-site visit or a virtual call. Our team will confirm the appointment and share exact directions.`
- **Form Fields:** `Name (required) | Phone/WhatsApp (required) | Email (required) | Property (dropdown or prefilled from listing) | Preferred Date | Preferred Time | Viewing Mode (On-site / Virtual) | Notes`
- **Success Message:** `"Your viewing request has been received. We'll confirm your slot via WhatsApp and share directions to the property."`
- **Error Message:** `"We couldn't submit your request. Please check your details or WhatsApp us on +254 721 426 508."`
- **WhatsApp Fallback CTA:** `"Prefer to book via WhatsApp? Message us directly."` (prefilled with property and preferred date)

---

## 8. About Us (`/about`)
- **Meta Title:** `About Apogee Realty Homes — Verified Real Estate in Nairobi & Kiambu`
- **Meta Description:** `A real estate agency focused on accurate listings, clear communication, and reliable execution across Kiambu and Nairobi. Meet the team.`
- **Target Keywords:** `real estate agency Nairobi, property agent Kiambu, verified listings Kenya`
- **Main Heading (H1):** `About Apogee Realty Homes`
- **Subheading:** `A real estate agency focused on accurate listings, clear communication, and reliable execution across Kiambu and Nairobi.`
- **Our Story:** `Apogee Realty Homes was established to address the everyday frustrations clients face in the Kenyan property market—unavailable listings still advertised online, vague pricing, and slow follow-up. Operating across Kiambu and Nairobi, we focus on verified mandates, honest property information, and structured support from initial inquiry to contract signing.`
- **Our Mission (H3):** `To provide buyers, tenants, and landlords with accurate property information, responsive representation, and dependable management across Nairobi and Kiambu.`
- **Our Vision (H3):** `To be a trusted real estate agency in Kenya known for straightforward dealings, verified listings, and consistent client service.`
- **Verified Listings:** `We confirm ownership, pricing, and availability status before bringing a property to market.`
- **Clear Communication:** `Direct answers on property condition, service charges, payment terms, and transaction timelines.`
- **Local Market Knowledge:** `Hands-on familiarity with residential and commercial corridors across Kiambu and Nairobi.`
- **Trust & Credibility H2:** `Registered, Accountable, and Locally Based`
- **Registration & Licensing:** `Estate Agents Registration Board status [to be confirmed].`
- **Team Profiles:** `[Placeholder — names, roles, and brief bios for client-supplied principals/agents.]`
- **Client Testimonials:** `[Placeholder — 2–3 short quotes with client first name and property type, subject to consent.]`
- **Fee Transparency:** `"We discuss commission and fee structures upfront before any engagement—no hidden charges."`

---

## 9. Contact Us (`/contact`)
- **Meta Title:** `Contact Apogee Realty Homes — Nairobi & Kiambu`
- **Meta Description:** `Call, WhatsApp, or email us about a listing, property management, or a consultation. We respond during working hours, Monday to Saturday.`
- **Target Keywords:** `contact property agent Nairobi, real estate agency contact Kiambu`
- **Main Heading (H1):** `Contact Us`
- **Subheading:** `Reach out regarding a listing, property management, or a consultation.`
- **Intro Paragraph:** `Call, WhatsApp, email, or submit the form below. We respond during working hours and coordinate viewings and meetings around your schedule.`
- **Direct Contact Details:**
  - Phone & WhatsApp: `+254 721 426 508`
  - Email: `info@apogeerealtyhomes.co.ke`
  - Operating Areas: `Kiambu & Nairobi, Kenya`
  - Working Hours: `Monday – Saturday, 8:00 AM – 6:00 PM`
- **Form Fields:** `Name | Phone | Email | Enquiry Type (Listing / Management / Consultation / Other) | Message`
- **Success Message:** `"Thank you. We'll respond within working hours, usually the same day."`
- **Error Message:** `"Something went wrong. Please try again or WhatsApp us on +254 721 426 508."`

---

## 10. Frequently Asked Questions (`/faq`)
- **Meta Title:** `Frequently Asked Questions | Apogee Realty Homes`
- **Meta Description:** `Direct answers on property viewings, listing availability, fees, deposits, and property management in Nairobi and Kiambu.`
- **Main Heading (H1):** `Frequently Asked Questions`
- **Subheading:** `Direct answers on viewings, listing availability, and property management.`
- **Starter Questions:**
  - **How do I arrange a property viewing?** Click "Book a Viewing" on any listing or use the Site Viewing page to select your preferred date and time. Both in-person visits and live video walkthroughs are available.
  - **Are the availability statuses on the site accurate?** Yes. Listings are updated to reflect whether a property is Available, Under Offer, Sold, or Rented so you do not waste time on closed deals.
  - **Which locations do you cover?** We handle residential, commercial, and land transactions across Kiambu and Nairobi.
  - **How do I onboard my rental property for management?** Submit your property details on the Property Management page or call/WhatsApp us on +254 721 426 508 to arrange a site inspection and management proposal.

---

## 11. Legal Pages (`/privacy` & `/terms`)
- **Privacy Policy (`/privacy`):**
  - **Main Heading (H1):** `Privacy Policy`
  - **Subheading:** `How Apogee Realty Homes collects and handles your contact information.`
  - **Summary Paragraph:** `When you submit a viewing booking, consultation request, or chat inquiry, we collect only the details required to respond to you and coordinate your request. We do not sell or distribute your personal data to unauthorized third parties.`
- **Terms of Service (`/terms`):**
  - **Main Heading (H1):** `Terms of Service`
  - **Subheading:** `Terms governing the use of the Apogee Realty Homes website and listing information.`
  - **Summary Paragraph:** `Asking prices, property specifications, and availability statuses are published in good faith and remain subject to formal verification, contract terms, and availability at the time of offer.`