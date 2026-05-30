# AETHER LUXE — Joey's Heritage Concierge Service

> Arrive in an Era of Elegance

![Hero Section](public/hero-preview.png)

A heritage luxury limousine, party bus, and executive airport concierge service for the Tri-State Area.
Built from a Google Stitch design (*Heritage Emerald* — a dark, editorial, Art-Deco aesthetic).

## Stack
- Next.js 16 (App Router, TypeScript, Tailwind v4)
- Framer Motion, lucide-react
- Fonts: EB Garamond, Cormorant Garamond, DM Sans, Jost

## Pages
Home · Fleet · Services (Limousine / Party Bus / Airport) · About · Gallery · FAQ · Contact

## Getting Started
```bash
npm install
npm run dev
```

## Template Architecture
All client-specific data lives in [`src/lib/site-config.ts`](src/lib/site-config.ts) — the single source
of truth for business name, phone, email, address, hours, stats, nav, and footer. Brand colors and design
tokens are in [`src/app/globals.css`](src/app/globals.css) (`@theme`). Swap those plus `public/images/` to
re-skin for a new client.
