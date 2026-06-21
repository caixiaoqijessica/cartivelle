# Cartivelle — Travel Art Portfolio & Shop

A production-ready travel art website featuring an interactive 3D globe, immersive city pages, a filterable gallery of watercolor postcards and travel photography, and a frontend-only shop prototype for travel painting essentials.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — page transitions, gallery stagger, and cart drawer animations
- **React Three Fiber** — interactive 3D globe

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Interactive 3D globe with clickable city markers |
| `/city/[slug]` | City pages with itinerary, gallery, and journal |
| `/gallery` | Masonry grid with city/year filters and lightbox |
| `/shop` | Product catalog — travel watercolour sets and palettes |
| `/checkout` | Shipping form, order summary, and mock checkout flow |
| `/about` | Artist bio, brand story, and contact links |

## Shop (prototype)

The shop is **UI-only** — no auth, payments, or backend. It demonstrates a Cartivelle-branded ecommerce experience alongside the portfolio.

**Features:**
- Mock product catalog in `data/products.ts` (Watercolour Travel Set, Watercolour Palette)
- React Context cart with `localStorage` persistence (`cartivelle-cart`)
- Cart button in the header with item count badge
- Slide-in cart drawer with quantity controls and subtotal
- Checkout page with shipping form and order summary
- “Place order” shows a mock confirmation (e.g. `CVL-…`) and clears the cart

**Not included (by design):** Stripe, user accounts, API routes, inventory, or real order storage.

## Project Structure

```
app/              # Next.js App Router pages (including /shop, /checkout)
components/
  globe/          # 3D globe and city markers
  city/           # City page sections
  gallery/        # Masonry grid, filters, lightbox
  shop/           # Product cards, cart drawer, checkout UI
  layout/         # Header, Footer, CartShell
  ui/             # Shared UI (SectionHeading, etc.)
context/          # CartContext (cart state + localStorage)
data/             # Mock data (cities, trips, images, products)
lib/              # Types, cart helpers, data utilities, geo math
public/           # Static assets
```

## Build

```bash
npm run build
npm start
```
