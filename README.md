# Wander & Wash — Travel Art Portfolio

A production-ready travel art portfolio website featuring an interactive 3D globe, immersive city pages, and a filterable gallery of watercolor postcards and travel photography.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — page transitions and animations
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
| `/city/[slug]` | City pages (London, Paris, Tokyo) with itinerary, gallery, and journal |
| `/gallery` | Masonry grid with city/year filters and lightbox |
| `/about` | Artist bio, brand story, and contact links |

## Project Structure

```
app/              # Next.js App Router pages
components/       # React components (globe, city, gallery, layout, ui)
data/             # Mock data (cities, trips, images)
lib/              # Types, data helpers, utilities, geo math
public/           # Static assets
```

## Build

```bash
npm run build
npm start
```
