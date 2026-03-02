
# Add Background Images to 6 Page Hero Sections

## Overview
Add uploaded background images to the hero sections of 6 pages, following the same pattern already established on the About and Products pages -- background image displayed in original colors with no overlay, dark navy text with drop shadows.

## Image Assignments

| Page | Image File | Asset Name |
|------|-----------|------------|
| Oral Hygiene | tooth-brush-towel-copy-space.jpg | oral-hygiene-hero-bg.jpg |
| Manufacturing | image-12.png (baby items flat lay) | manufacturing-hero-bg.jpg |
| Certifications | Gemini certification badge image | certifications-hero-bg.png |
| Export | Gemini cargo ship image | export-hero-bg.png |
| Parenting Guide | Family with baby image | parenting-guide-hero-bg.png |
| Contact | Baby care accessories flat lay | contact-hero-bg.jpg |

## Changes Per Page (same pattern for all 6)

For each page:

1. **Copy the uploaded image** to `src/assets/` with the appropriate name
2. **Import the image** at the top of the component file
3. **Replace the hero section** from a simple `bg-primary` colored box to:
   - A relative container with min-height (`min-h-[420px] md:min-h-[500px]`)
   - An absolute-positioned background `<img>` with `object-cover`
   - No overlay div (original image colors preserved)
   - Text updated from white (`text-primary-foreground`) to dark navy (`text-primary`) with `drop-shadow-md` for readability

## Files Modified
- `src/pages/OralHygiene.tsx`
- `src/pages/Manufacturing.tsx`
- `src/pages/Certifications.tsx`
- `src/pages/Export.tsx`
- `src/pages/ParentingGuide.tsx`
- `src/pages/Contact.tsx`

## New Assets Created
- `src/assets/oral-hygiene-hero-bg.jpg`
- `src/assets/manufacturing-hero-bg.jpg`
- `src/assets/certifications-hero-bg.png`
- `src/assets/export-hero-bg.png`
- `src/assets/parenting-guide-hero-bg.png`
- `src/assets/contact-hero-bg.jpg`

## Technical Details

The hero section template for each page will follow this structure:

```text
<section className="relative min-h-[420px] md:min-h-[500px] overflow-hidden flex items-center">
  <div className="absolute inset-0">
    <img src={heroBgImage} alt="" className="h-full w-full object-cover" />
  </div>
  <div className="container relative max-w-3xl text-center py-20 md:py-28">
    <h1 className="text-3xl font-bold tracking-tight text-primary md:text-5xl drop-shadow-md">
      Page Title
    </h1>
    <p className="mt-4 text-lg text-primary/70 drop-shadow-sm">
      Page description text
    </p>
  </div>
</section>
```

For the Export page (dark ocean background), text will use `text-white` instead of `text-primary` for contrast. All other pages have light-toned backgrounds suitable for dark text.
