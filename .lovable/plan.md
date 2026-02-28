

# Hero Section Redesign -- Nurtura-Inspired Theme

Apply the muted mauve/dusty rose color palette, serif typography, and rounded buttons **only to the hero section** of the homepage so you can preview the look before rolling it out site-wide.

## Changes

### 1. Add Serif Font (Google Fonts)
**File: `index.html`**
- Add a `<link>` tag for **Playfair Display** (serif) from Google Fonts in the `<head>`.

### 2. Register Serif Font in Tailwind
**File: `tailwind.config.ts`**
- Add `fontFamily: { serif: ['"Playfair Display"', 'serif'] }` inside `theme.extend`.

### 3. Restyle the Hero Section Only
**File: `src/pages/Index.tsx`** (lines 73-112 only)
- Change hero background from `bg-primary` to an inline style or a new utility using the Nurtura mauve tone (`hsl(326, 24%, 44%)`).
- Apply `font-serif` to the H1 heading for the editorial serif look.
- Make the two CTA buttons pill-shaped by adding `rounded-full` class overrides.
- Adjust the gradient overlay to use the mauve tone instead of the current navy primary.
- Keep the Badge, paragraph text, and all content exactly the same.

No changes to:
- Global CSS variables (keeps existing theme for the rest of the site)
- Other pages
- Header, footer, or navigation
- Any text or content

## Files Modified
| File | Change |
|------|--------|
| `index.html` | Add Google Font link for Playfair Display |
| `tailwind.config.ts` | Add `fontFamily.serif` |
| `src/pages/Index.tsx` | Hero section only: mauve background, serif H1, rounded-full buttons |

