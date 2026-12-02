# Legacy Elite Sports: Sportswear & Teamwear website (React)

Catalogue website for the Legacy Elite Sports **sportswear catalogue**, in a "Navy & Gold" style
taken from the PDF catalogue. It is a copy of the leather / race-gear site in the parent folder,
with its own products, photos, colours and quote list.

Built with Vite, React 18, React Router and Framer Motion. No prices are shown anywhere:
visitors build a quote list and send one request.

## What's in the catalogue
52 styles in 8 collections, with every photo cropped from the PDF (`public/img/products`, named by style code):

| Collection | Codes |
|---|---|
| Soccer uniforms | SU-001 to SU-020 |
| Basketball uniforms | BB-001 to BB-008 |
| American football uniforms | AFU-001 to AFU-004 |
| Soccer socks | SS-001 to SS-004 |
| Shin guards | SG-001 to SG-004 |
| Soccer balls | SB-001 to SB-004 |
| Goalkeeper gloves | GKG-001 to GKG-004 |
| Soccer drawstring bags | SU-B01 to SU-B04 |

## Run it
1. Install Node.js 18 or newer.
2. In this `sportswear` folder run `npm install`, then `npm run dev` and open the address it prints.

## Netlify
This site is deployed on Netlify from the `main` branch with **Base directory** `sportswear`
(settings in `sportswear/netlify.toml`). Every push to `main` that changes files in `sportswear/` redeploys it.

## Publish it
Run `npm run build` in this folder. Upload the contents of `sportswear/dist` to any web host
(Netlify, Vercel, GitHub Pages, cPanel hosting...). It uses hash links (`/#/collections`),
so no server setup is needed. On Netlify/Vercel, set the project's base directory to `sportswear`.

## Quote requests
By default "Send quote request" opens the visitor's email app addressed to
legacyelitesportsllc@gmail.com with the list filled in, and "Copy request" copies it.
To receive requests straight into an inbox instead, create a free form at formspree.io
and build with:  `VITE_QUOTE_ENDPOINT=https://formspree.io/f/yourid npm run build`

The quote list is saved separately from the leather site's list, so both sites can share a domain.

## Where to change things
- Products, collections, sizes, contact details: `src/data/catalogue.js`
- Colours and styling: `src/styles.css` (colours at the top)
- Pages: `src/pages/`   Photos: `public/img/products/`   Logo: `public/img/brand/`
