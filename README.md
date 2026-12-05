# Mahnoor Naeem — Portfolio

A modern, animated portfolio built with **Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lenis**.

## Edit the content
All text (profile, services, projects, experience, skills) lives in **`src/lib/content.ts`**.
Images are in `public/` (`mahnoor.webp`, `work/*.webp`, `Mahnoor_Naeem_CV.pdf`).

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

## Build & deploy
```bash
npm run build      # static site → /out
```
- **Vercel** (recommended): push this folder to GitHub → "Add New Project" on vercel.com → import → Deploy.
- **Netlify / GitHub Pages / any host**: upload the `out/` folder.

After you have a domain, add `metadataBase: new URL("https://your-domain")` to `metadata` in
`src/app/layout.tsx` so link previews (WhatsApp, LinkedIn) show your picture.

## What's inside
| Section | Animation |
|---|---|
| Hero | Letter-by-letter name reveal, rotating role text, interactive neural-network canvas, orbiting tech ring, magnetic buttons, parallax on scroll |
| Tech band | Infinite marquee |
| About | Words light up as you scroll, animated counters |
| Services | Bento grid with mouse-follow spotlight |
| Work | Stacking sticky case-study cards with **live animated product mockups** (RAG chat, source router, receipt scanner, MCP agent trace, anime pipeline) + pinned horizontal project rail |
| Process | Sticky step panel with progress |
| Experience | Timeline line that draws while scrolling |
| Contact | Copy-email, service picker, mailto form, marquee |

Respects `prefers-reduced-motion`. Fully responsive.
