# Little Chefs, Big Adventures

A fast, interactive Static Site Generation (SSG) web platform that helps parents transform their children's diets using behavior-changing tools inspired by the children's book *"The River Inside Tommy."*

## Overview

**Little Chefs, Big Adventures** is built for exhausted parents seeking mealtime breakthroughs. The platform combines the narrative magic of *The River Inside Tommy* with practical, sensory-aware tools that make healthy eating feel like an exciting adventure rather than a daily battle.

### Key Themes from the Book

- **The River of Life** — A magical river flowing through every child's body
- **The Throat Chute** — The waterfall where food and water enter
- **Nutrient Fishermen** — Helpers that catch good nutrients from healthy foods
- **Sparkling vs. Sticky** — A clean, flowing river (healthy) vs. a clogged, slow river (unhealthy)
- **Good Fuel** — Apples, carrots, clean water, and whole foods

## Features

### 1. Landing Page & Book Sales Engine
- High-converting responsive design
- Prominent book feature section with Amazon CTA
- Whimsical yet structured educational tone

### 2. River Stewardship Log
- Client-side React component using `localStorage`
- Log daily food interactions (water, fruits, vegetables, whole foods)
- Visual progression meter showing river health (Sticky → Sparkling)
- Unlockable digital achievement badges
- Zero backend dependency

### 3. Sensory-Based Recipe & Ingredient Explorer
- Ultra-fast static search engine
- Custom sensory category filters:
  - **Texture Profiles:** Crunchy, Smooth, Squishy, Crisp
  - **Visual/Color Profiles:** Red, Orange, Yellow, Green, Blue, Purple, Brown, White
  - **Temperature Profiles:** Cold, Frozen, Warm, Hot
- Interactive "Did You Know?" fact boxes (3rd-grade reading level)
- Reduces food anxiety through gentle education

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 (App Router) | Framework with SSG (`output: 'export'`) |
| TypeScript | Type safety |
| Tailwind CSS 4 | Utility-first styling |
| Lucide React | Iconography |
| Local JSON | Data storage (zero database overhead) |
| localStorage | Client-side state persistence |

## Getting Started

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production (static export)
pnpm build

# The static site will be generated in the `out/` directory
```

## Project Structure

```
little-chefs-big-adventures/
├── public/
│   └── assets/
│       ├── characters/     # Character profiles (e.g., Timothy)
│       └── book-art/       # Illustrations from the book
├── src/
│   ├── app/
│   │   ├── layout.tsx      # Root layout with Header/Footer
│   │   ├── page.tsx        # Landing page
│   │   ├── river-log/      # River Stewardship Log page
│   │   └── recipe-explorer/ # Recipe Explorer page
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── BookFeature.tsx
│   │   ├── FeaturesGrid.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Testimonials.tsx
│   │   ├── RiverLogClient.tsx
│   │   └── RecipeExplorerClient.tsx
│   └── data/
│       └── recipes.json    # Recipe data with sensory metadata
├── .github/
│   └── workflows/
│       └── deploy.yml      # CI/CD pipeline
├── next.config.ts          # SSG configuration
└── package.json
```

## Deployment

The project is configured for static export. Deploy the `out/` directory to any static hosting provider:

- **Vercel** — Zero-config deployment (recommended)
- **Netlify** — Use the included GitHub Actions workflow
- **GitHub Pages** — Upload the `out/` directory
- **Cloudflare Pages** — Connect your repository

## Performance

Designed for 100/100 Lighthouse scores:
- Static Site Generation (no server-side rendering)
- No database overhead
- Optimized fonts and minimal JavaScript
- All interactive features use client-side state only

## Book Link

[The River Inside Tommy on Amazon](https://a.co/d/02R8VLP8)

## License

All rights reserved. Little Chefs, Big Adventures.
