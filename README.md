# Apollo Stream TV — Next.js conversion

This project wraps the complete mirrored website in a Next.js 14 Pages Router application while preserving the original HTML, CSS, JavaScript, images, fonts, and other static assets under `public/legacy/www.apollostreamtv.com`.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production: `npm run build` then `npm start`.

## Routes

116 routes were generated from the supplied HTML files, including the home page, information pages, and blog articles. `route-map.json` maps each Next.js route to its preserved source document.

## Notes

The original mirrored documents are preserved and served inside the Next.js route shell so their original page layout and asset paths remain intact. The original website's client-side scripts continue to run inside each document. This is a compatibility conversion; the legacy page markup has not yet been refactored into individual React components.
