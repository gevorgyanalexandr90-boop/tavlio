# Tavlio: food delivery platform (front end)

**Live demo:** https://tavlio-nine.vercel.app

![Tavlio home page](docs/home.jpg)

A responsive food delivery site with 14 restaurants and 115 dishes. It has search, category and restaurant filters, a cart with working promo codes, favorites, checkout and order tracking.

This is a portfolio concept: restaurants, prices and reviews are fictional, and no orders are fulfilled.

![Restaurant list](docs/restaurants.jpg)

React 19 and Vite, plain CSS, no UI framework.

## Run it

```bash
npm install
npm run dev            # local development
npm run build          # production build in dist/
npm run build:folder   # site with named image files in dist-folder/ (used by Vercel)
npm run build:single   # one self-contained HTML file in dist-single/
```

`dist/` can go on any static host (Netlify, Vercel, GitHub Pages). Routing uses the URL hash, so no server rules are needed.

## Structure

```
src/
  config.js      Brand name, contact details, currency, fees
  data/          Restaurants, menus, categories, offers, reviews, photo ids
  lib/           Pricing (totals, promo rules) and search, filters, sorting
  context/       Cart, favorites, account and orders, saved in localStorage
  hooks/         Hash router and accessible dialog behavior
  components/    Reusable UI: cards, cart, search, dialogs, photos
  pages/         One file per page
  styles/        base (tokens), components, pages
```

## Change things

- **Rebrand:** `BRAND` in `src/config.js`, colors at the top of `src/styles/base.css`.
- **Menus and restaurants:** `src/data/restaurants.js`.
- **Promo codes:** `src/data/offers.js`. Each offer holds its own discount rule.

## Photos

Photos load from Unsplash. To host them yourself, run `npm run photos`, add `VITE_LOCAL_PHOTOS=true` to a `.env` file and rebuild. If a photo fails, the site tries another photo from the same category, then one bundled in `src/assets` (from Pexels). Every dish has its own photo: keep `src/data/photos.js` free of duplicates when you add to it.

## Demo behavior

Login, checkout, contact and newsletter run in the browser only. Nothing is sent, passwords are not stored, and order tracking is sped up. Restaurants, prices and reviews are fictional.

`npm run build:single` builds the photos into the page from `photos/embedded.json`, so `Tavlio.html` shows every dish even offline. A dish you add later loads from Unsplash until its photo is in that file.
