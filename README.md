# FRESCO

A premium cold-pressed juice brand experience built with Next.js. FRESCO is a brand showcase and flavor-discovery experience, not an e-commerce checkout.

**Brand line:** PURE BY NATURE. BOLD BY FLAVOR.

## Experience

- Cinematic, scroll-pinned flavor journey across Pomegranate, Citrus, and Green Blend.
- Editorial brand story with scroll-driven chapter transitions.
- Benefits, product collection, brand experience, and final call-to-action sections.
- Responsive navigation with a mobile menu.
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

## Before a real-world launch

This project is currently a brand showcase. Before using it as a live commercial product, replace the sample social destinations with the brand's official profiles, add the final production domain and social preview artwork, and verify all product, ingredient, process, and nutrition claims against approved brand information.
