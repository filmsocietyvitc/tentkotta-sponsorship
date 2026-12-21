# TENTKOTTA '27 — VIT Talkies × Vibrance 2027

A single-page interactive sponsorship proposal website for **Tentkotta '27** at VIT Chennai, styled with a **1990s Indian Cinema × VHS Retro** editorial aesthetic.

## Tech Stack

- **Next.js (App Router)** + **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (reveals, ticket interactions, modals, mobile menu)
- **GSAP + ScrollTrigger** (35mm reel scroll progress bar)
- **Lucide React** icons

## Folder Structure

```text
tentkotta-27/
├── public/
│   ├── images/
│   │   ├── 2026/      # Verified Vibrance 2026 event photographs
│   │   ├── team/      # Core team portrait photographs (4:5 recommended)
│   │   ├── posters/   # Final 2027 movie posters once announced
│   │   └── logos/     # Club, festival & confirmed partner logos
│   └── textures/      # Optional high-res texture overlays
├── src/
│   ├── app/           # layout.tsx, globals.css, page.tsx
│   ├── components/    # Modular section & cinema UI components
│   ├── data/          # Editable copy, placeholders, team & sponsorship data
│   └── lib/           # Enquiry submission adapter (Supabase-ready)
└── package.json
```

## Replacing Placeholder Content

All unconfirmed facts, stats, prices, movie titles, languages, team details, and photographs are clearly labelled placeholders. Update these files before publishing:

1. **Event & Contact Details** — `src/data/site.ts`
2. **2026 Edition Photographs** — drop images in `public/images/2026/` and update `src/data/edition2026.ts`
3. **2027 Movie Slate & Posters** — `src/data/edition2027.ts`
4. **Verified Audience & Reach Stats** — `src/data/audience.ts`
5. **Sponsorship Pricing & Deliverables** — `src/data/sponsorship.ts`
6. **Core Team Cast & Crew** — drop portraits in `public/images/team/` and update `src/data/team.ts`
7. **Event Gallery** — `src/data/gallery.ts`

## Connecting Supabase for Enquiries

The form currently runs in local preview mode with full validation and a stamped cinema-ticket confirmation receipt. To persist submissions to Supabase, follow the commented template in `src/lib/submitEnquiry.ts`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.
