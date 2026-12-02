# Legacy Elite Sports website (React)

One website for both Legacy Elite Sports LLC catalogues:

- **Leather & Race**: leather race suits, race and biker jackets, vests and gloves, in the "Race Red" style.
- **Sportswear**: sublimated soccer, basketball and American football uniforms and accessories, in the "Navy & Gold" style.

Visitors land on a split-screen entrance (`/#/`) and pick a catalogue. Each catalogue keeps its own
look under its own address (`/#/leather/...` and `/#/sports/...`). A bar under the header switches to the other
catalogue behind a branded wipe. Both catalogues share **one quote list**, so a customer can request race suits
and soccer kits in a single request.

Built with Vite, React 18, React Router and Framer Motion. No prices are shown anywhere:
visitors build a quote list and send one request.

## Run it
1. Install Node.js 18 or newer.
2. In this folder run `npm install`, then `npm run dev` and open the address it prints.

## Deploy on Netlify
One Netlify site serves everything. The settings are in `netlify.toml`:

| Base directory | Build command | Publish directory |
|---|---|---|
| *(leave empty)* | `npm run build` | `dist` |

Optional: a second Netlify site with **Base directory** `sportswear` (for example `legacy-sports.netlify.app`)
builds the same website but opens straight into the Sportswear catalogue (settings in `sportswear/netlify.toml`).

Links from the old separate sites (`/#/collections/...`, `/#/product/...`) are redirected to the right catalogue.

## Publish it elsewhere
Run `npm run build` and upload the contents of the `dist` folder to any web host
(Vercel, GitHub Pages, cPanel hosting...). It uses hash links, so no server setup is needed.
To skip the entrance and open one catalogue, build with `VITE_START=sports` (or `leather`).

## Quote requests
By default "Send quote request" opens the visitor's email app addressed to
legacyelitesportsllc@gmail.com with the list filled in, and "Copy request" copies it.
To receive requests straight into an inbox instead, create a free form at formspree.io
and build with:  `VITE_QUOTE_ENDPOINT=https://formspree.io/f/yourid npm run build`

## Where to change things
| What | Leather & Race | Sportswear |
|---|---|---|
| Products, collections, contact details | `src/leather/data/catalogue.js` | `src/sports/data/catalogue.js` |
| Colours and styling (colours at the top) | `src/leather/styles.css` | `src/sports/styles.css` |
| Pages | `src/leather/pages/` | `src/sports/pages/` |

- Entrance page: `src/shared/Gateway.jsx`. Catalogue switch bar: `src/shared/DivisionStrip.jsx`. Switch wipe: `src/shared/Switcher.jsx`. Their styles: `src/shared/shared.css`.
- Shared quote list: `src/shared/QuoteContext.jsx`.
- Photos: `public/img/products/` (named by style code) and `public/img/scenes/`. Logo: `public/img/brand/`.
- Each catalogue's stylesheet is automatically scoped to its own pages at build time (see `vite.config.js`),
  so the two designs never affect each other.
