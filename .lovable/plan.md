

## Plan: Complete Homepage Rewrite with Final Content

The current homepage has 7 sections (Hero, Legacy, Featured Products, Brand, Why Choose BRW, Certifications, Global Export, CTA). The user wants a completely restructured 9-section homepage plus updated hero and footer content.

### Changes Required

**1. Hero Section (`src/components/hero/HeroSection.tsx`)**
- Add badge: "Since 1966 — Trusted Worldwide"
- Update subtext to: "Trusted baby care manufacturer since 1966."
- Headline and buttons already match — no change needed

**2. Complete rewrite of `src/pages/Index.tsx`** — replace all existing sections with:

| # | Section | Key Elements |
|---|---------|-------------|
| 2 | Trust Bar | Horizontal strip with 5 trust badges (Est. 1966, ISO, BIS, OEM/ODM, 50+ Countries) |
| 3 | Products | 6 category cards (Feeding Bottles, Sipper & Training Cups, Breast Pumps, Teethers & Soothers, Oral Hygiene, Baby Care & Safety) each with emoji icon, description, 4 bullet features, "View Products" button. Bottom: "Download Full Catalogue" button |
| 4 | OEM/ODM | Text section with 3 bullet points + "Enquire for OEM/ODM" button |
| 5 | Stats | 4 animated count-up stats (58+ Years, 3 Facilities, 50+ Countries, 4 Certifications) |
| 6 | MA & PA Brand | Brand image + copy + "Explore MA & PA" button |
| 7 | Certifications | 4 cert badges (ISO 9001, BIS, CE, FDA) with updated heading/subtext |
| 8 | Global Export | Map image + 5 country flags + updated copy |
| 9 | CTA | Updated heading "Let's Build Something Great Together" with 2 buttons: "Become a Distributor" + "Request OEM/ODM Quote" |

**3. Footer (`src/components/layout/Footer.tsx`)**
- Update tagline to: "Because your baby isn't just a customer — they are our inspiration."
- Update quick links: Home, About Us, MA & PA, Products, Manufacturing, Certifications, Export, Contact
- Update address: "102, Matrupriya CHS Ltd, Near Satva Hotel, Link Road, Chikoowadi, Borivali West, Mumbai — 400 092"

### Technical Details

- The 6 product category cards will be a new data-driven grid component within Index.tsx
- Stats section will use a simple count-up animation (IntersectionObserver + requestAnimationFrame), similar to what already exists in `BentoProductRange.tsx`
- Trust bar will be a slim horizontal section with icons from lucide-react
- Country flags will use emoji flags as specified
- "Download Full Catalogue" button will link to `/products` (or a PDF if available)
- All sections follow the existing alternating background pattern and design system

### Files to Edit
- `src/components/hero/HeroSection.tsx` — add badge, update subtext
- `src/pages/Index.tsx` — full rewrite with 9 new sections
- `src/components/layout/Footer.tsx` — update links, tagline, address

