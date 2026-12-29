# Cartivelle — Travel Art Portfolio & Shop

Jessica's digital atlas: an interactive 3D globe, a page for each place, a photo gallery and a playful passport for an About page. A shop for postcards painted on those trips opens in March 2027. Commissions are open now, by email.

Live at [cartivelle.vercel.app](https://cartivelle.vercel.app).

## Tech stack

- **Next.js 15** (App Router), **React 19** and **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** for animation and **Lenis** for smooth scrolling
- **React Three Fiber** for the globe
- **Leaflet** for the city maps
- **Cloudinary** hosts some of the photos
- **Vercel** for hosting and analytics

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. No settings are needed to run it.

Before pushing, check that these pass:

```bash
npm run lint
npm run build
```

Pushing to `main` updates the live site.

## Pages

| Route | What it is |
|-------|------------|
| `/` | The globe, with a pin for each place |
| `/city/[slug]` | A place: map, journal, and its itinerary and gallery where there are any |
| `/gallery` | All photos, with a filter by place and a full-screen view |
| `/shop` | "Opening March 2027", and how to commission a painting |
| `/commissions` | What can be commissioned, and an interest form until `COMMISSIONS_OPEN` in `data/commissions.ts` is on |
| `/about` | The passport, and ways to get in touch |
| `/checkout` | Closed: sends visitors to `/shop` |
| `/api/subscribe` | Email sign-up. Not connected to an email service yet |

The site also makes its own sitemap, `robots.txt` and share images.

## Content

Only real content is shown. A place without a journal says "journal coming soon", and a place without photos has no gallery section.

[CONTENT-STATUS.md](CONTENT-STATUS.md) lists what is real, what was written from notes, what comes from elsewhere, and which file to edit for each. Hero photos are from Wikimedia Commons, and each one's credit has to stay on its city page.

## Shop

- **Everything is digital:** nothing is printed or posted. Products are in `data/downloads.ts`, and each goes on sale once it has a price and a link to buy it. An outside service takes the payment and delivers the file.
- **The old cart** uses `data/products.ts`, which is empty, so the cart button is hidden.
- **Checkout is closed** by `CHECKOUT_OPEN` in `lib/checkout.ts`. The cart and checkout screens exist, but the form is a mock that takes no payment and saves no order. Don't open it until real payment works.

## Settings

All optional. In development they go in `.env.local`, and for the live site in the Vercel project. See `.env.example`.

| Name | What it does |
|------|--------------|
| `NEXT_PUBLIC_SITE_URL` | The site's public address. Defaults to `https://cartivelle.vercel.app` |
| `NEXT_PUBLIC_SIGNUP_ENABLED` | Set to `1` to show the email sign-up. Leave it unset until an email service and a privacy notice are ready |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Only for using a different Cloudinary account. A wrong value breaks the Wrocław photos |

## Project structure

```
app/              Pages, share images, sitemap and the sign-up API route
components/
  about/          Passport and contact checklist
  city/           City page sections
  contact/        Commission button
  gallery/        Photo grid, filters and full-screen view
  globe/          3D globe and pins
  home/           Welcome screen and night sky
  layout/         Header, footer and cart wrapper
  motion/         Shared animations
  shop/           Shop page, cart and checkout screens
  signup/         Email sign-up form
  transition/     Page transitions
  ui/             Shared pieces such as headings and postmarks
context/          Cart state, saved in the browser
data/             Places, photos, map pins, the UK trip and products
lib/              Types, settings and helpers
public/           Hero photos, globe maps and other images
scripts/          One-off maintenance scripts
```
