# Unique Fencing & Landscapes — one-page website

Standalone Next.js site for a fencing and landscaping business. Static export, ready for Vercel or any static host.

**Live demo:** https://unique-fencing-landscapes.vercel.app

## Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS 3
- `output: "export"` — builds to static HTML in `out/`

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm install
npm run build
```

Static files are written to `out/`.

## Deploy on Vercel

Import this repo at [vercel.com/new](https://vercel.com/new). Build command: `npm run build`. No environment variables required for the public marketing site.

## Licence

Site design and code exported from the WebForTrades pipeline for download and reuse.
