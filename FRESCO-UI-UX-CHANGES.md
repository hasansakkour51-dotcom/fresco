# FRESCO UI/UX Update

## Mobile navigation
- Hero flavor panels now use horizontal pointer swipes and left/right keyboard navigation on mobile.
- Brand Story chapters use the same interaction model.
- Mobile no longer pins Hero, Brand Story, or Benefits to a vertical ScrollTrigger timeline.
- Desktop ScrollTrigger experiences remain enabled at their existing breakpoints.

## Commerce feedback
- Product-card Add to Cart and Quick View Add to Cart now call the same SweetAlert2 helper and share the same configuration.
- Selecting “View bag” opens the cart; selecting “Keep browsing” leaves the customer in context.
- SweetAlert2 is dynamically imported when needed.

## Required dependency
Run this from the project root after extracting the update:

```bash
npm install sweetalert2
```

This adds SweetAlert2 to `package.json` and updates `package-lock.json`.

## Validation
TypeScript/TSX syntax transpilation passed for all 21 source files.
A full Next.js typecheck, lint, and production build were not run in this environment because the archive did not include `node_modules` and package registry access was unavailable.
