# Legacy Elite Sports website (React)

Catalogue website for Legacy Elite Sports LLC in the "Race Red" style.

> This folder is the **leather & race gear** catalogue. The **sportswear & teamwear** catalogue
> (soccer, basketball, American football uniforms and accessories) lives in [`sportswear/`](sportswear/README.md)
> as its own separate site.
Built with Vite, React 18, React Router and Framer Motion. No prices are shown anywhere:
visitors build a quote list and send one request.

## Run it
1. Install Node.js 18 or newer.
2. In this folder run `npm install`, then `npm run dev` and open the address it prints.

## Deploy both sites on Netlify (one repository, two sites)
This repository holds two separate websites, so create **two Netlify sites** from it, both on the `main` branch:

| Netlify site | Base directory | Build command | Publish directory |
|---|---|---|---|
| Leather & race gear | *(leave empty)* | `npm run build` | `dist` |
| Sportswear & teamwear | `sportswear` | `npm run build` | `dist` (i.e. `sportswear/dist`) |

The settings are already in `netlify.toml` and `sportswear/netlify.toml`, so for the second site you only need to
choose "Add new site → Import an existing project", pick this repository again and type `sportswear` as the
**Base directory**. Each site only rebuilds when its own files change: a push to `main` that touches
`sportswear/` redeploys the sportswear site, and any other change redeploys the leather site.

## Publish it
Run `npm run build`. Upload the contents of the `dist` folder to any web host
(Netlify, Vercel, GitHub Pages, cPanel hosting...). It uses hash links (`/#/collections`),
so no server setup is needed.

## Quote requests
By default "Send quote request" opens the visitor's email app addressed to
legacyelitesportsllc@gmail.com with the list filled in, and "Copy request" copies it.
To receive requests straight into an inbox instead, create a free form at formspree.io
and build with:  `VITE_QUOTE_ENDPOINT=https://formspree.io/f/yourid npm run build`

## Where to change things
- Products, collections, contact details: `src/data/catalogue.js`
- Colours and styling: `src/styles.css` (colours at the top)
- Pages: `src/pages/`   Photos: `public/img/`
