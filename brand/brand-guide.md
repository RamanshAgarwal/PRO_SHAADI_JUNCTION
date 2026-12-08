# Brand Identity & Print Guidelines
## Shaadi Junction | Pro Package Deliverable — Heptley Webworks

---

## 1. Brand Essence & Tagline

**Brand Name:** Shaadi Junction  
**Positioning:** A complete, family-centred Indian wedding platform uniting Matrimonial Matchmaking, Wedding Planning & Management, and Wedding Vendor Discovery across India.  
**Brand Personality:** Elegant, warm, culturally rooted, modern, trustworthy, and editorial — never flashy or cluttered.

### Tagline Options *(Pending Client Approval)*

1. **Provisional (currently in use across website & brand kit):**  
   > *"Where Every Love Story Finds Its Beginning."*
2. **Alternative 1:**  
   > *"From the First Match to the Final Phera."*
3. **Alternative 2:**  
   > *"Two Families. One Celebration. One Trusted Junction."*

---

## 2. Colour Palette (HEX, RGB & CMYK)

| Swatch | Role | HEX | RGB | CMYK (Coated Print) |
|---|---|---|---|---|
| **Warm Ivory** | Primary page & stationery background | `#FBF7F0` | `251, 247, 240` | `0, 2, 5, 2` |
| **Warm Pearl** | Alternate section & subtle card surface | `#F5EEE3` | `245, 238, 227` | `0, 3, 7, 4` |
| **Champagne** | Soft accent surfaces, dividers on dark | `#EAD9BF` | `234, 217, 191` | `0, 7, 18, 8` |
| **Champagne Deep** | Hairlines, borders, subtle rules | `#D6BF9A` | `214, 191, 154` | `0, 11, 28, 16` |
| **Rose Soft** | Delicate blush wash & icon badges | `#ECD8D1` | `236, 216, 209` | `0, 8, 11, 7` |
| **Muted Rose** | Editorial floral & warm secondary accent | `#C4948C` | `196, 148, 140` | `0, 24, 29, 23` |
| **Deep Burgundy** | Primary brand colour, primary CTAs | `#6E1F30` | `110, 31, 48` | `0, 72, 56, 57` |
| **Burgundy Deep** | Dark editorial sections, hover states, stationery | `#4C1421` | `76, 20, 33` | `0, 74, 57, 70` |
| **Burgundy Ink** | Footer, dark overlays, deepest tone | `#2B0A13` | `43, 10, 19` | `0, 77, 56, 83` |
| **Antique Gold** | Decorative hairlines, logo arch, ornaments only | `#B08D57` | `176, 141, 87` | `0, 20, 51, 31` |
| **Gold Light** | Gold ornaments & italic accents on dark backgrounds | `#D4B98A` | `212, 185, 138` | `0, 13, 35, 17` |
| **Gold Deep** | Eyebrows & small accent text on light (WCAG AA ≥4.5:1) | `#85652F` | `133, 101, 47` | `0, 24, 65, 48` |
| **Editorial Ink** | Primary headings & body copy (≈15:1 on ivory) | `#24191B` | `36, 25, 27` | `0, 31, 25, 86` |
| **Ink Muted** | Secondary body copy (≈7:1 on ivory) | `#5C5052` | `92, 80, 82` | `0, 13, 11, 64` |
| **Ink Subtle** | Captions & metadata (≈4.9:1 on ivory) | `#7A6C6E` | `122, 108, 110` | `0, 11, 10, 52` |

> **Accessibility Rule:** Never use Antique Gold (`#B08D57`) for small body text on Ivory (`#FBF7F0`). Use Gold Deep (`#85652F`) for small text on light backgrounds and Gold Light (`#D4B98A`) on dark burgundy backgrounds.

---

## 3. Typography

Maximum of **two** brand font families (both SIL Open Font License 1.1, self-hosted under `app/fonts/`):

1. **Cormorant Garamond** — *Editorial Display & Headings*
   - Weights used: Regular (`400`), Medium (`500`), Semibold (`600`), plus **Italic** for emotional emphasis (e.g., *"Junction"* in the wordmark, editorial accents).
   - Never use all-caps with tight tracking in Cormorant Garamond; prefer sentence case with balanced line-height (`1.05–1.2`).
2. **Manrope** — *Body Copy, Navigation, Forms & UI*
   - Weights used: Regular (`400`), Medium (`500`), Semibold (`600`).
   - Used for all body paragraphs (`16px`, line-height `1.7`), uppercase eyebrows (`12px`, `0.22em` tracking), buttons, and print contact details.

---

## 4. Logo System & Usage Guidelines

The Shaadi Junction mark depicts a refined ogee **mandap arch** where two rising lines meet at a single *bindu* — symbolising the junction of two families — framing two interlocking wedding rings.

### Logo Files (`brand/logo/`)
| File | Usage |
|---|---|
| `logo-primary-horizontal.svg` | Default logo for website header, documents, and presentations on light backgrounds |
| `logo-stacked.svg` | Centered compositions, visiting card front, square profile headers |
| `logo-icon.svg` | Favicon, app icon, social avatars, watermark, small stamps |
| `logo-dark.svg` | Single-colour dark printing, monochrome documents, rubber stamps |
| `logo-white.svg` | Dark burgundy (`#4C1421` / `#2B0A13`) or dark photographic backgrounds |
| `logo-tagline.svg` | Hero lockups, stationery, and formal brand introductions *(provisional tagline)* |

### Clear Space
Maintain a minimum clear space equal to **`1×` the height of the capital "S"** (or `0.5×` the width of the arch icon) on all four sides of the logo. No text, borders, or other graphics may enter this zone.

### Minimum Logo Sizes
- **Primary Horizontal:** `120 px` wide (digital) / `32 mm` wide (print)
- **Stacked Logo:** `96 px` wide (digital) / `26 mm` wide (print)
- **Icon-Only Mark:** `24 px` wide (digital) / `10 mm` wide (print)
- **Tagline Lockup:** `180 px` wide (digital) / `48 mm` wide (print) — never shrink below legible 7pt tagline size.

### Logo Don'ts
- Do not stretch, skew, or alter the proportions of the mark or wordmark.
- Do not change the wordmark colours or apply drop shadows, bevels, or metallic gradients.
- Do not place the full-colour dark wordmark on dark or busy photographic backgrounds — use `logo-white.svg`.
- Do not rearrange the arch and interlocking rings.

---

## 5. Print Deliverables (`brand/print/`) & Pre-Press Instructions

All print SVGs use **millimetre (`mm`) `viewBox` and dimensions**, embed **base64 WOFF2 brand fonts**, and keep all typography at **≥ 7 pt (≥ 2.47 mm)**.

| Deliverable | File | Trim Size | Bleed | Total Canvas | Notes |
|---|---|---|---|---|---|
| **A4 Letterhead** | `letterhead-a4.svg` | 210 × 297 mm | 0 mm (standard office) | 210 × 297 mm | Replace `[CLIENT TO PROVIDE]` fields before print |
| **Visiting Card (Front)** | `visiting-card-front.svg` | 88.9 × 50.8 mm | 3 mm all sides | 94.9 × 56.8 mm | All text ≥ 4 mm inside trim |
| **Visiting Card (Back)** | `visiting-card-back.svg` | 88.9 × 50.8 mm | 3 mm all sides | 94.9 × 56.8 mm | Includes verified vector QR code (regenerate once final domain is confirmed) |
| **ID Card (Portrait CR80)** | `id-card-cr80.svg` | 54 × 85.6 mm | 2 mm all sides | 58 × 89.6 mm | Includes photo, name, role, ID number & blood group placeholders |
| **Shopfront Signage** | `signage-shopfront.svg` | 1200 × 400 mm *(provisional)* | 10 mm *(confirm with fabricator)* | 1220 × 420 mm | **Confirm final dimensions & bleed with client and signage fabricator** |

### Pre-Press Preparation (Before Sending to Commercial Printer)

1. **Update Client Placeholders:** Replace every `[CLIENT TO PROVIDE]` field and regenerate the visiting card QR code for the final production domain (`https://...`).
2. **Hide Guide Layer:** Turn off or delete the `<g id="print-guides-hide-before-export">` layer in each print SVG so dashed trim boxes do not print.
3. **Convert Fonts to Outlines (Paths):**
   - **Adobe Illustrator:** Open SVG → `Select All (Ctrl+A)` → `Type → Create Outlines (Ctrl+Shift+O)`.
   - **Inkscape (free):** Open SVG → `Edit → Select All in All Layers` → `Path → Object to Path (Ctrl+Shift+C)`.
   - *Why:* Commercial print RIPs do not load embedded WOFF2 web fonts; outlining guarantees 100% identical letterforms with zero font substitution.
4. **Convert RGB to CMYK PDF (`PDF/X-1a:2001` or `PDF/X-4`):**
   - Set document colour mode to **CMYK** (`ISO Coated v2` or printer-supplied ICC profile).
   - Verify the brand burgundy (`C0 M72 Y56 K57`) and ivory (`C0 M2 Y5 K2`) against the table in Section 2.
   - Export as print-ready **PDF/X-1a** with crop marks and document bleed settings enabled (3 mm for visiting cards, 2 mm for CR80 ID cards, fabricator-confirmed bleed for signage).
   - For metallic gold foil stamping on visiting cards, optionally separate the `#D4B98A` gold elements onto a dedicated spot-colour layer named `FOIL_GOLD`.
