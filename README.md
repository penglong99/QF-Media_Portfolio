# QF-Media — Creative Media Agency Website

A modern, responsive, fully static portfolio website for **QF-Media**, built with React, Vite, TypeScript, Tailwind CSS, React Router, Framer Motion, and React Icons.

## Stack

- **React 18** + **TypeScript**
- **Vite** — dev server & build tool
- **Tailwind CSS** — utility-first styling, custom design tokens
- **React Router v6** — client-side routing across 5 pages
- **Framer Motion** — page transitions, scroll reveals, hover/gesture animations
- **React Icons** (Feather + Font Awesome sets)

No backend, database, or API calls — all content lives in typed data files under `src/data`.

## Getting started

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

Other scripts:

```bash
npm run build    # type-check + production build to dist/
npm run preview  # preview the production build locally
npm run lint     # run ESLint
```

## Adding your hero background video

Drop an `.mp4` file at:

```
public/videos/hero-reel.mp4
```

The Hero section already points to this path and gracefully falls back to an animated gradient background if the file is missing — see `public/videos/README.txt` for recommended specs.

## Project structure

```
src/
├── components/
│   ├── layout/       Navbar, Footer, Layout, PageHeader, PageTransition, BackToTop
│   ├── ui/            Button, Container, GlassCard, SectionHeading, SEO
│   ├── sections/      Hero, AboutPreview, ServicesPreview, PortfolioPreview, Team, Testimonials, ContactCTA
│   └── portfolio/     CategoryFilter, PortfolioGrid, PortfolioCard, Lightbox
├── pages/             Home, About, Services, Portfolio, Contact, NotFound
├── data/              services.ts, portfolio.ts, team.ts, testimonials.ts, social.ts, values.ts, nav.ts
├── types/             Shared TypeScript interfaces
├── hooks/             useScrollToTop, useScrolled, useCountUp
├── index.css          Tailwind layers + design-system utility classes
├── App.tsx            Route definitions
└── main.tsx           Entry point
```

## Editing content

Everything is data-driven — to update site content, edit the relevant file in `src/data/`:

| What to change | File |
|---|---|
| Nav links | `src/data/nav.ts` |
| Services offered | `src/data/services.ts` |
| Portfolio/case studies | `src/data/portfolio.ts` |
| Team members | `src/data/team.ts` |
| Client testimonials | `src/data/testimonials.ts` |
| Social media links | `src/data/social.ts` |
| Company stats, values, process steps | `src/data/values.ts` |

Images currently use placeholder URLs from `picsum.photos` (seeded, so they're stable across reloads) — swap the `image` fields in the data files for your own asset URLs or local files in `src/assets`.

## Design system

Defined in `tailwind.config.ts`:

- **Background** `#1A1A1A`, **Cards** `#2C2C2C`, **Accent** `#5FA8FF`
- Display font: Bebas Neue (condensed, cinematic headlines)
- Body font: Inter
- Mono/utility font: Space Mono (used for "timecode" style labels — e.g. `00:01 — About`)
- Signature motif: viewfinder corner brackets (`.qf-viewfinder` class in `index.css`) that appear on hover across cards, images, and panels — a nod to QF-Media's roots as a video production studio
- Glassmorphism surfaces via `.qf-glass`

## Deployment

This is a static site — the `npm run build` output in `dist/` can be deployed to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, S3, etc.) with no server-side configuration required.
