

# Dynamic Navbar on MA & PA Brand Page

## What Changes

When a user navigates to the **"Our Brand – MA & PA"** page (`/brand`), the navbar will automatically transform:

1. **Logo area**: Instead of showing "Borivli Rubber Works / Since 1966" text, it will display the **MA & PA logo image** (`brw-mapa-logo.png`)
2. **Color scheme**: The navbar background shifts from white to a warm **cream (#fdf8f4)** with a gold top border always visible (not just on scroll)
3. **Nav link colors**: Adjust to match the brand page palette
4. On all other pages, the navbar stays exactly as it is now -- no changes

## File Modified

**`src/components/layout/Header.tsx`** -- single file change

## Technical Details

- Detect the Brand page using the existing `pathname` from `useLocation()`: `const isBrandPage = pathname === "/brand"`
- Import the MA & PA logo: `import mapaLogo from "@/assets/brw-mapa-logo.png"`
- **Logo swap**: Conditionally render the logo image (rounded, ~40px height) instead of the text block when `isBrandPage` is true. The logo links to `/brand` on that page.
- **Background**: When `isBrandPage`, use `bg-[#fdf8f4]` base background (instead of white), and always show the gold top border (`border-t-[#c9a84c]`)
- **Smooth transition**: All color changes use the existing `transition-all duration-500` so the swap feels seamless when navigating between pages
- The scroll behavior (shrink, blur, shadow) remains identical on all pages

