

## Plan: Complete Design System Overhaul

This is a large overhaul touching every homepage section component plus the footer and CSS. I'll break it into focused tasks.

### Files to Edit

| File | Changes |
|------|---------|
| `src/components/stats/StatsSection.tsx` | Change `backgroundColor: "#000000"` to `"#1A1F36"` navy |
| `src/components/cta/CtaSection.tsx` | Change background from white to `#1A1F36` navy, update all text colors for dark background (headings white, body `rgba(255,255,255,0.70)`, gold accents), update button styles (primary gold bg, outline transparent with gold border) |
| `src/components/export/ExportSection.tsx` | Rewrite to 2-column layout: left text + country pills on cream `#FDF8F4`, right side uses `react-simple-maps` world map with gold markers and pulse animations. Install `react-simple-maps` package |
| `src/components/brand/MaPaBrandSection.tsx` | Change background from gradient to flat cream `#FDF8F4`, update body font from Nunito Sans to DM Sans, update button bg from plum to navy `#1A1F36` with gold hover |
| `src/components/certifications/CertificationsSection.tsx` | Already navy, minor refinements — add `border-bottom` styling for rows, ensure consistent spacing |
| `src/components/products/BentoProductSection.tsx` | Major rework: update Card 1 image URL, Card 4 redesign (remove "4th Most Loved" gold card, replace with proper dark green card with features), update gap to 20px, add "View Products" buttons to cards, update Card 2 image |
| `src/components/layout/Footer.tsx` | Complete rewrite: 4-column layout, darkest navy `#0F1428` bg, gold gradient top border, BRW watermark, Quick Links, Products, Contact columns, updated bottom bar |
| `src/pages/Index.tsx` | Update section spacing/container styles |
| `src/index.css` | Update bento grid gap to 20px, add new hover styles, CTA button hover updates |

### Detailed Changes by Section

**Stats (StatsSection.tsx):** Single change — replace `#000000` with `#1A1F36`.

**CTA (CtaSection.tsx):** Background `#1A1F36` navy instead of white. Heading color white. Body text `rgba(255,255,255,0.70)`. Button 1: gold bg `#C9A84C`, navy text. Button 2: transparent bg, gold border, white text, hover fills gold. Contact items white text. Particles gold opacity 0.12 (already correct).

**Export (ExportSection.tsx):** Replace full-screen map overlay with 2-column cream layout. Left: tag, heading, body, vertical country pills, button. Right: install `react-simple-maps` for interactive SVG map with gold markers and pulse rings. If `react-simple-maps` cannot be installed, fall back to a styled static map image with the existing dot approach but on cream background.

**MA & PA (MaPaBrandSection.tsx):** Replace gradient background with flat cream. Change body font to DM Sans. Button: navy bg, white text, hover gold.

**Bento Products (BentoProductSection.tsx):**
- Card 1: Update image URL to `photo-1584820927498-cfe5211fd8bf`
- Card 2: Update bottom image to `photo-1563208723-4af0e89af2e8`, add border `2px solid rgba(201,168,76,0.3)`
- Card 3: Background to `#2D1B2E` (deep plum — currently close)
- Card 4: Complete redesign — dark green `#1A3A2A` bg, proper card with icon, heading, description, 4 features, circular product image. Remove "4th Most Loved" content
- Card 5: Add 4 feature checkmarks (currently only has description)
- Card 6: Add feature checkmarks to middle column
- Grid gap: 20px
- Add "View Products →" links to cards 2-5

**Footer:** Full 4-column rewrite with:
- Col 1: Brand + tagline + small lifestyle image
- Col 2: Quick Links (8 items)
- Col 3: Our Products (6 items)
- Col 4: Contact info
- Gold gradient top border
- BRW watermark
- Bottom copyright bar

**CSS Updates:**
- Bento grid gap from `1rem` to `20px`
- CTA button hover styles for new dark bg context
- Footer link hover animations

### New Dependency
- `react-simple-maps` for the Export section world map

### Implementation Order
1. CSS + global updates
2. Stats section (trivial fix)
3. CTA section (bg + color flip)
4. MA & PA section (bg + font fixes)
5. Bento Products section (card redesigns)
6. Export section (2-column + map)
7. Footer (complete rewrite)

