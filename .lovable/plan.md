
# Complete MA & PA Brand Page Redesign

## Overview
A total visual overhaul of the Brand page and Footer (when on `/brand`) to create a warm luxury lifestyle aesthetic -- completely distinct from the corporate BRW site. The navbar is NOT touched.

## Files Modified
1. **`src/pages/Brand.tsx`** -- Complete rewrite of all 6 sections + scroll progress bar + new animations
2. **`src/components/layout/Footer.tsx`** -- Conditional deep plum styling when on `/brand` route
3. **`index.html`** -- Add Playfair Display and Nunito Sans Google Fonts

## Design System Changes
- **Headings**: Switch from Cormorant Garamond to **Playfair Display** (serif, bolder)
- **Body text**: Switch from DM Sans to **Nunito Sans** (softer, rounder)
- **Color palette**: Navy replaced by **Deep Plum #2d1b1e** as primary dark; add **Dusty Rose #e8c4b8**; keep Gold #c9a84c and Cream #fdf8f4
- **Background rhythm**: Alternate cream and blush -- never plain white

## Section-by-Section Plan

### Scroll Progress Bar (new)
- Fixed gold bar at top of page (3px height, z-9999) that fills as user scrolls
- Managed via `useEffect` scroll listener in Brand component

### Section 1 -- Hero (100vh)
- Full viewport height with blush gradient background (135deg, cream to dusty rose)
- 2-column: left 55% text / right 45% image
- Gold pill badge "A Brand by Borivli Rubber Works" at top
- Heading in Playfair Display 64px deep plum
- 80px gold decorative line
- Body text in Nunito Sans 17px #5a4a4a
- 3 trust badges as blush pills: "BIS Certified" / "Safety Tested" / "Since 1966"
- Right: hero image in tall rounded rect (32px radius) with 400px blush circle decoration behind it
- Floating "Trusted by Mothers" card with infinite float animation
- Load animation: staggered word reveal for heading, image slides from right

### Section 2 -- "Care You Can Trust" (Editorial Strip)
- Full-width deep plum #2d1b1e background -- dramatic contrast
- 3-column layout: gold quote mark + heading | paragraph 1 | paragraph 2 + italic tagline
- Stagger animation from bottom

### Section 3 -- Product Range (Bento Grid)
- Cream background, Playfair Display 52px heading
- CSS Grid bento layout (3 cols, 2 rows):
  - Cell 1 (2-col span): Feeding Bottles -- blush card, large
  - Cell 2: Nipples -- dark plum card, white text
  - Cell 3: Stat card "58+" gold number
  - Cell 4: Quote card, italic Playfair gold
  - Cell 5 (2-col span): Oral Hygiene -- wide white card, gold top border
- All cards hover: lift -6px, deeper shadow, 0.3s
- Stagger animate on scroll

### Section 4 -- "Manufactured with Precision"
- Blush #fef3ef background
- 2-column: left text + stat pills / right image with gold offset frame
- "Our Manufacturing" gold pill tag
- Heading Playfair 52px plum
- 3 stat pills (white, rounded 50px) with gold numbers
- Factory image with parallax (0.6x scroll speed) and gold frame offset 16px
- Animate text from left, image from right

### Section 5 -- "Supporting Parents" (Dark Lifestyle)
- Deep plum #2d1b1e background
- Large centered Playfair 60px white heading + gold underline
- Body Nunito 18px white/72% centered
- 3 feature cards: glass-morphism style (white/6% bg, gold border)
  - Gold Lucide icons, white text
  - Hover: gold border, lift -6px
- Stagger cards from bottom

### Section 6 -- CTA
- Warm blush gradient matching hero
- Heading Playfair 64px deep plum
- Large decorative blush glow circle (600px, blur 80px) behind heading
- Pill-shaped button: deep plum bg, cream text, Playfair italic
- Hover: gold bg, plum text, scale 1.03
- Scale-in animation from 0.9

### Footer (conditional)
- Detect `/brand` route via `useLocation()`
- When on brand page: deep plum #2d1b1e bg, gold 3px top border gradient
- Logo text in Playfair white, "Established 1966" in gold
- Column headings: gold uppercase Nunito 11px
- Links: white/60% with gold hover
- Bottom bar: white/10% border, Nunito 12px white/40%
- On all other pages: footer stays exactly as-is

## Technical Details
- Fonts loaded via Google Fonts link in `index.html` and applied via inline `fontFamily` styles (page-scoped, won't affect other pages)
- All animations use Intersection Observer via enhanced `useScrollReveal` hook
- Parallax effect on manufacturing image via scroll event listener
- Floating card animation via CSS `@keyframes` defined inline or in the component
- Scroll progress bar via scroll event listener updating a fixed div's width
- All content text preserved exactly as-is -- only styling and layout changes
