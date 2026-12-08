# Shaadi Junction — Pro Package Website & Brand Kit

**Agency:** Heptley Webworks  
**Package:** Pro Package — ₹11,999 + GST  
**Delivery Commitment:** 10 Working Days  
**Revision Rounds Included:** 5 Rounds  
**Care Plan:** 3 Months Post-Launch  
**Target Market:** All India  

Shaadi Junction is a service-oriented Indian wedding platform uniting three core services:
1. **Matrimonial Matchmaking** (`/matrimonial-matchmaking`)
2. **Wedding Planning & Management** (`/wedding-planning`)
3. **Wedding Vendor Discovery** (`/vendor-discovery`)

---

## 1. Architecture & Technology Stack

- **Framework:** Next.js 16 (App Router, TypeScript strict mode, Vercel-compatible Node.js runtime — not static export)
- **Styling:** Tailwind CSS v4 (CSS-only tokens & animations; no UI kit, no animation library)
- **Typography:** Two self-hosted `next/font/local` families (`Cormorant Garamond` + `Manrope`, SIL OFL 1.1)
- **Database:** MongoDB Atlas via official `mongodb` Node.js driver (no Mongoose)
- **Validation:** Zod (`z.strictObject` + NoSQL payload guard)
- **Lead Alerts:** Meta WhatsApp Cloud API (server-side Utility template)
- **Analytics:** Cookieless `@vercel/analytics` (rendered only when `process.env.VERCEL` is set)
- **Client Component Islands (3 total):**
  1. `components/layout/MobileMenu.tsx`
  2. `components/forms/EnquiryForm.tsx`
  3. `components/ui/TrackedLink.tsx`

### Strict Pro Scope Exclusions (Not Built)
No admin dashboard, login/registration, self-update CMS, blog, newsletter, live chat, online booking/payments, embedded Google Map, third-party scripts, vendor accounts/marketplace, matrimonial user profiles, automated matchmaking engine, invoices, quotations, social media kit, or flex/banner designs.

---

## 2. Project Structure

```text
app/
  layout.tsx                     # Root layout, fonts, header, footer, mobile bar, conditional Vercel Analytics
  page.tsx                       # Home (includes LocalBusiness + BreadcrumbList JSON-LD)
  about/page.tsx                 # About + Founder story placeholder
  services/page.tsx              # Services overview
  matrimonial-matchmaking/page.tsx
  wedding-planning/page.tsx
  vendor-discovery/page.tsx
  portfolio/page.tsx             # Editorial wedding gallery
  contact/page.tsx               # Direct links (WhatsApp, Call, Map) + advanced enquiry form
  privacy-policy/page.tsx        # Draft Privacy Policy (pending client legal review)
  api/enquiry/route.ts           # POST-only hardened enquiry endpoint
  opengraph-image.tsx            # 1200×630 social sharing image
  icon.svg                       # Brand favicon
  sitemap.ts                     # XML sitemap (all 9 routes)
  robots.ts                      # robots.txt (disallows /api/)
  fonts.ts                       # Self-hosted Cormorant Garamond + Manrope loader
  globals.css                    # Design tokens & pure-CSS animations
components/
  layout/                        # Header, MobileMenu, Footer, MobileActionBar, Logo
  sections/                      # HomeHero, PageHero, ServiceShowcase, GalleryMosaic, ProcessSteps, FeatureList, EnquirySection, ContactQuickLinks, RelatedServices, FinalCta, PendingContent
  ui/                            # Button, Section, PhotoFrame, MotifArt, Ornament, Icons, ContactAction, TrackedLink, serviceEmblems
  seo/                           # Breadcrumbs (with BreadcrumbList JSON-LD), JsonLd, LocalBusinessJsonLd
  forms/                         # EnquiryForm, fields
lib/
  site.ts                        # Centralized business config & services (single source of truth)
  pages.ts                       # Per-page SEO plan & metadata helper
  media.ts                       # Centralized photography manifest (one-file swap for client photos)
  content.ts                     # Shared service copy
  contact.ts                     # WhatsApp / Call / Map / Email URL builders
  db.ts                          # Server-only MongoDB Atlas connection (official driver)
  leads.ts                       # Server-only Zod schema, phone normalization & lead persistence
  rate-limit.ts                  # Server-only salted SHA-256 IP rate limiting
  whatsapp.ts                    # Server-only WhatsApp Cloud API notification sender
scripts/
  setup-db.mjs                   # One-time/repeatable MongoDB TTL & lookup index setup
brand/
  logo/                          # 6 SVG logo variations (horizontal, stacked, icon, dark, white, tagline)
  print/                         # Print-ready mm SVGs (A4 letterhead, visiting card front/back + QR, CR80 ID card, signage)
  brand-guide.md                 # HEX/RGB/CMYK palette, typography, logo rules, taglines, pre-press guide
  google-business-profile.md     # GBP content & compliance guide
public/images/editorial/         # Representative editorial wedding photos (replaceable in lib/media.ts)
.env.example                     # Server-only environment variable names (no values)
```

---

## 3. Page & Primary Search Phrase Plan

| Page | Route | Primary Search Phrase | Title (≤ 60 chars) |
|---|---|---|---|
| Home | `/` | `Indian wedding platform` | Indian Wedding Platform \| Shaadi Junction |
| About | `/about` | `about Shaadi Junction` | About Shaadi Junction \| Indian Wedding Platform |
| Services | `/services` | `wedding services in India` | Wedding Services in India \| Shaadi Junction |
| Matchmaking | `/matrimonial-matchmaking` | `matrimonial matchmaking service` | Matrimonial Matchmaking Service \| Shaadi Junction |
| Wedding Planning | `/wedding-planning` | `wedding planning and management` | Wedding Planning and Management \| Shaadi Junction |
| Vendor Discovery | `/vendor-discovery` | `wedding vendor discovery` | Wedding Vendor Discovery in India \| Shaadi Junction |
| Portfolio | `/portfolio` | `Indian wedding portfolio` | Indian Wedding Portfolio & Gallery \| Shaadi Junction |
| Contact | `/contact` | `contact Shaadi Junction` | Contact Shaadi Junction \| Wedding Enquiries |
| Privacy Policy | `/privacy-policy` | `privacy policy` | Privacy Policy \| Shaadi Junction |

---

## 4. Local Development Setup

### Prerequisites
- Node.js `>= 20.9.0` (tested on Node 24)
- npm `>= 10`

### Steps
```bash
npm install
cp .env.example .env.local
# Fill in all 10 server-only values in .env.local
npm run setup-db
npm run dev
```

### Verification Commands
```bash
npm run typecheck
npm run lint
npm run build
npm audit
```

---

## 5. MongoDB Atlas Setup

1. Create a MongoDB Atlas cluster in an India region (e.g., **Mumbai `ap-south-1`**) and note the hosting region for the Privacy Policy.
2. Create a dedicated database user with **minimum privilege**: `readWrite` restricted **only** to the project database (`MONGODB_DB`, e.g. `shaadi_junction`). Never use `atlasAdmin`.
3. Configure Network Access (allow Vercel egress IPs or `0.0.0.0/0` with strong credentials + TLS).
4. Set `MONGODB_URI` (SRV connection string with TLS enabled) and `MONGODB_DB` in `.env.local` and Vercel.
5. Run the index setup script once:
   ```bash
   npm run setup-db
   ```
   This creates:
   - `leads.createdAt` — TTL index (`31,536,000` seconds = **365 days**).
   - `rate_limits.expiresAt` — TTL index (`expireAfterSeconds: 0`, auto-cleans 10-minute rate-limit records).
   - `rate_limits.{ ipHash: 1, createdAt: -1 }` — compound lookup index.

> Indexes are **never** created inside `/api/enquiry` requests.

---

## 6. WhatsApp Cloud API Setup

When a valid enquiry is saved to MongoDB, `app/api/enquiry/route.ts` sends **one** WhatsApp Cloud API template alert to the business owner (`LEAD_ALERT_TO`) with a 5-second timeout:
- If Meta returns HTTP 2xx → `alertStatus = "sent"`.
- If Meta fails, times out, or credentials are absent → `alertStatus = "failed"`.
- **The saved lead is never deleted on WhatsApp failure**, and the visitor's success response depends only on database persistence.

### Proposed Meta Utility Template (Submit for Approval)
- **Template Name:** `shaadi_junction_lead_alert`
- **Category:** `UTILITY`
- **Language:** `English (en)`
- **Body:**
  ```text
  New Shaadi Junction website enquiry received.

  Name: {{1}}
  Mobile: {{2}}
  Service: {{3}}
  Page: {{4}}

  Please follow up with the customer promptly.
  ```
- **Parameter mapping (in exact order):**
  1. `{{1}}` — Customer name
  2. `{{2}}` — Normalized Indian mobile number (`+91XXXXXXXXXX`)
  3. `{{3}}` — Selected service name
  4. `{{4}}` — Page URL where the enquiry was submitted

### Setup Steps
1. Create a Meta App in [Meta for Developers](https://developers.facebook.com/) and add the **WhatsApp** product.
2. Connect the business phone number and note the **Phone Number ID** (`WHATSAPP_PHONE_NUMBER_ID`).
3. Create a **System User** in Meta Business Settings with `whatsapp_business_messaging` permission and generate a permanent access token (`WHATSAPP_TOKEN`).
4. Submit the Utility template above in WhatsApp Manager and wait for **Approved** status.
5. Set these **server-only** environment variables (never prefix with `NEXT_PUBLIC_`):
   - `WHATSAPP_API_BASE=https://graph.facebook.com`
   - `WHATSAPP_API_VERSION=v21.0`
   - `WHATSAPP_PHONE_NUMBER_ID=...`
   - `WHATSAPP_TOKEN=...`
   - `WHATSAPP_TEMPLATE_NAME=shaadi_junction_lead_alert`
   - `LEAD_ALERT_TO=91XXXXXXXXXX`

> **Status:** Integration code is implemented and verified against a local mock endpoint, but is **not live** until Meta credentials and template approval are provided.

---

## 7. Vercel Deployment

1. Import the repository into Vercel (Framework Preset: **Next.js**).
2. Add all **10 server-only environment variables** from `.env.example` in **Project → Settings → Environment Variables** (including a long random `IP_HASH_SALT` and the canonical `SITE_URL`, e.g. `https://shaadijunction.in`).
3. Enable **Vercel Web Analytics** in the Vercel dashboard (the app renders `<Analytics />` automatically when `process.env.VERCEL` is set).
4. Attach the client's custom domain and verify HTTPS + HSTS + `/sitemap.xml` + `/robots.txt` + `/opengraph-image`.
5. Run `npm run setup-db` against the production MongoDB Atlas database before opening traffic.

---

## 8. Three-Month Post-Launch Care Plan

Included with the Heptley Webworks Pro Package for **3 calendar months** from the date of production launch:

- **Uptime & Deployment Health:** Monitoring Vercel deployment health, SSL certificate renewal, and DNS/domain continuity.
- **Security & Dependency Maintenance:** Monthly `npm audit` checks and patch-level security updates for Next.js, MongoDB driver, and Zod (no breaking redesigns).
- **Enquiry & Alert Verification:** Periodic test checks of MongoDB Atlas lead persistence, TTL index health, and WhatsApp Cloud API alert delivery.
- **Minor Content & Detail Updates:** Text corrections, contact detail updates in `lib/site.ts`, or swapping newly approved client photographs into `lib/media.ts` (up to reasonable maintenance scope; new pages or Scale features are outside care plan scope).
- **Response SLA:** Issue acknowledgement within 1–2 business days.

---

## 9. Five Revision Rounds Policy

Included with the Heptley Webworks Pro Package: **up to 5 consolidated revision rounds** prior to final launch sign-off.

- **How a round works:** Client consolidates all copy, visual, layout, or branding feedback into a single list per round. Heptley Webworks implements the round and presents an updated preview for sign-off.
- **Covered within rounds:** Copy edits, tagline selection, colour/spacing refinements, swapping client photographs, and adjusting brand kit/print text placeholders.
- **Outside revision scope:** Adding excluded Scale features (dashboards, logins, booking systems, vendor marketplaces, CMS, etc.) or full structural redesigns after design sign-off.

---

## 10. Client Inputs, Assets & Approvals Required Before Launch

Before production launch, the client must supply and approve:

1. **Business & Contact Details (`lib/site.ts`):**
   - Registered legal business name
   - Founder name & approved Founder Story notes (150–250 words)
   - Business phone number (display + E.164)
   - Customer-facing WhatsApp number
   - Owner's WhatsApp lead-alert number (`LEAD_ALERT_TO`)
   - Business email address
   - Business address & verified Google Maps pin URL
   - Business hours & service-area wording
   - Production domain (`SITE_URL`)
2. **Brand & Legal Approvals:**
   - Tagline approval (provisional vs. alternatives in `brand/brand-guide.md`)
   - Signage dimensions & fabricator bleed confirmation (`brand/print/signage-shopfront.svg`)
   - Legal-advisor review & approval of `app/privacy-policy/page.tsx` (effective date, hosting region, grievance officer name/email/address, response SLA)
3. **Photography & Print Assets:**
   - Approved Founder portrait photograph (replaces placeholder on `/about`)
   - Approved authentic client wedding photographs (swap into `lib/media.ts`; current editorial images are representative only)
   - Regenerate visiting card QR code for final production domain before commercial CMYK PDF export
4. **Production Credentials (Vercel Server-Only Env Vars):**
   - MongoDB Atlas `MONGODB_URI` & `MONGODB_DB`
   - Meta WhatsApp Cloud API credentials & approved Utility template
   - Production `IP_HASH_SALT` and `SITE_URL`






//mongodb+srv://<shaadi_junction_app>:<6CiMO73ndLYOsxIs>@shaadi-junction-pro.alfq0i5.mongodb.net/shaadi_junction_pro