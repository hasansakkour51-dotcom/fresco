# FRESCO

A premium cold-pressed juice brand and interactive e-commerce showcase built with Next.js. Cart, product quick views, and checkout are front-end demonstrations; no payment provider or order API is connected.

**Brand line:** PURE BY NATURE. BOLD BY FLAVOR.

## Experience

- Cinematic, scroll-pinned flavor journey across Pomegranate, Citrus, and Green Blend.
- Editorial brand story with scroll-driven chapter transitions.
- Benefits, product collection, brand experience, and final call-to-action sections.
- Responsive navigation with a mobile menu and live shopping-bag count.
- Demo cart with quantity updates, removal, subtotal, and mock checkout confirmation.
- Product quick views with ingredients, illustrative nutrition data, and add-to-cart controls.
- Concept retail-partner bar and clearly labeled sample tasting-panel testimonials.
- Subtle pointer-driven depth on the hero product presentation.
- Reduced-motion fallbacks that keep all core content available.

## Tech stack

- Next.js App Router
- React and TypeScript
- GSAP + ScrollTrigger
- Tailwind CSS v4 import pipeline with component-level CSS files
- Lucide icons, with custom inline SVGs for social brand marks
- `next/image` for responsive product imagery

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Project structure

```text
src/
  app/
    favicon.ico
    icon.svg
    apple-icon.png
    globals.css
    layout.tsx
    page.tsx
  components/
    layout/
      Navbar.tsx
      Navbar.css
    sections/
      Hero.tsx
      Hero.css
      BrandStory.tsx
      BrandStory.css
      Benefits.tsx
      Benefits.css
      ProductCollection.tsx
      ProductCollection.css
      BrandExperience.tsx
      BrandExperience.css
      FinalCTA.tsx
      FinalCTA.css
public/
  images/
    hero-pomegranate.webp
    hero-citrus.webp
    hero-green-transparent.webp
```

Each section owns its presentation in a neighboring CSS file. `globals.css` is reserved for design tokens, resets, typography defaults, accessibility helpers, and shared utilities.

## Brand system

- Midnight Plum: `#180D19`
- Pomegranate: `#B91F42`
- Citrus Orange: `#FF8A24`
- Fresh Lime: `#B6D957`
- Cream: `#FFF3DF`
- Display type: Space Grotesk
- Body type: Inter

## Demo data and before a real-world launch

Prices, nutrition values, product claims, partner names, and tasting-panel quotes are illustrative portfolio data. They are not verified product specifications, actual stockists, or genuine customer reviews. Replace them with approved, verified information before presenting FRESCO as a real product. The checkout is a UI demo only and does not process payments or create orders.

Before a real-world launch

This project is currently a brand showcase. Before using it as a live commercial product, replace the sample social destinations with the brand's official profiles, add the final production domain and social preview artwork, and verify all product, ingredient, process, and nutrition claims against approved brand information.

## Commerce showcase structure

```text
src/
  features/commerce/
    products.ts              # Shared demo catalog and pricing
    CommerceProvider.tsx     # Cart state and stable commerce actions
  components/commerce/
    ProductCardActions.tsx   # Quantity selector and add-to-cart actions
    CartDrawer.tsx           # Lazy-loaded cart drawer and demo checkout toast
    FlavorQuickView.tsx      # Lazy-loaded flavor details modal
    CommerceOverlays.css     # Drawer and modal presentation
  components/sections/
    SocialProof.tsx          # Concept partner bar and sample tasting notes
    SocialProof.css
```

The commerce overlays are dynamically imported and only mounted when opened. Cart actions use a separate stable context so changing the cart does not cause the GSAP hero to rerender. No payment SDK, backend, or additional package dependency was introduced.
