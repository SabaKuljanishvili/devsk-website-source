# DEVSK — Redesigned Website (React)

A full rebuild of devskstudio.com: React 18 + Vite + Tailwind CSS + Framer Motion.
Monochrome editorial design, scroll-linked zoom animations, staggered reveals,
custom cursor, magnetic buttons. Price Calculator removed. English copy. No emojis.

## Run locally
```
npm install
npm run dev       # dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Structure
```
src/
  components/   Navbar, Hero, Marquee, Services, Process, Stats,
                Work, About, Testimonials, Contact, Footer,
                Cursor, Magnetic (shared magnetic-hover wrapper)
  index.css     Tailwind + grain texture + custom cursor + scrollbar
  App.jsx       assembles all sections
tailwind.config.js   color tokens + fonts
```

## Deploying
`dist/` (already built and included in this delivery) is a static site —
drag-and-drop it onto Netlify/Vercel/any static host, or open `index.html`
directly for a quick local look (some effects need a real server for fonts to load reliably).
