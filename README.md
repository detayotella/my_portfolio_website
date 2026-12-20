# Adetayo Tella · Portfolio

Personal portfolio for **Adetayo Tella**, Computer Science graduate and AI/ML engineer.
Built around one positioning: *“I build intelligent systems and study how they work.”*

The site uses a bright editorial **Signal** design system: bone paper, cobalt, acid lime,
oversized Bricolage type, a custom working-loop hero, and a dark mode built on the same tokens.

**Stack:** Astro 5 + TypeScript + MDX + hand-written CSS. No UI framework and no animation
library. The only shipped JavaScript is progressive enhancement: theme toggle, mobile menu,
and copy-email button. Fonts are bundled locally through Fontsource.

## Commands

```bash
npm install       # once
npm run dev       # dev server at http://localhost:4321
npm run build     # production build → dist/
npm run preview   # serve dist/ locally
npm run check     # Astro + TypeScript diagnostics
```

Node 18.17+ / 20.3+ / 22+ (built with v24).

## What changed in the revamp

The old warm-paper “lab notebook” theme and terminal hero were replaced end to end:

| Area | Before | After |
| --- | --- | --- |
| Palette | Cream paper + burnt amber | Bone paper + cobalt `#1f3cff` + acid lime `#d9f24b` |
| Type | Space Grotesk + Inter | Bricolage Grotesque + Instrument Serif italic + Instrument Sans |
| Hero | Terminal card with typed commands | Custom “working loop” diagram and poster-scale headline |
| Work | Rounded cards led by raw repo screenshots | Dark featured case study with a redrawn RAG schematic, then browser-framed project cards |
| Sections | Boxed cards and small 11px labels | Editorial grid, numbered rows, full-bleed research band, larger readable labels |
| CSS | Tailwind utility classes | One token-based stylesheet in `src/styles/global.css` |
| Navigation | ClientRouter + scroll-spy + reveal observers | Sticky header, plain page loads, only three small scripts |
| SEO | Canonical always pointed at GitHub | Canonical emitted only when `site` is configured; OG image and favicon redrawn |
| Sub-pages | Terminal-style breadcrumbs | Shared editorial page heads, numbered prose, and matching “more” lists |

## Where to edit content

Content stays data-driven: update content without touching layout components.

| What | File |
| --- | --- |
| Name, statement, links, education, navigation | `src/data/profile.ts` |
| Skills (grouped, ordered) | `src/data/skills.ts` |
| Experience, education, certifications | `src/data/experience.ts` |
| Research notebook topics | `src/data/exploring.ts` |
| Projects (cards + case studies) | `src/content/projects/*.mdx` |
| Writing notes (posts + homepage list) | `src/content/writing/*.mdx` |
| Project screenshots | `src/assets/projects/*.png` |
| Colours, fonts, motion, prose styles | `src/styles/global.css` |
| Social share image template | `scripts/og-card.html` |

### Adding a project

Create `src/content/projects/my-project.mdx`:

```yaml
---
title: "My Project"
subtitle: "short subtitle"
summary: "One or two sentences shown on the homepage card."
tags: ["Python", "FastAPI"]
image: "my-project.png"   # optional; file in src/assets/projects/
imageAlt: "What the screenshot shows"
order: 5          # card number / sort order
featured: false   # true = the big featured block (only one)
links:
  repo: "https://github.com/you/your-repo"   # optional
  demo: "https://…"                          # optional
---
```

Write the case study body in Markdown/MDX. The card, URL (`/projects/my-project/`), and SEO
metadata are generated automatically. Screenshots are optimised to WebP at build time through
`astro:assets`.

The homepage featured card currently names three facts from the LangChain case study (five RAG
variants, one LLM-as-judge loop, one blog generator). If that project changes, update the
featured list in `src/components/ProjectsSection.astro` as well.

### Adding a writing note

Create `src/content/writing/my-note.mdx`:

```yaml
---
title: "My note"
description: "One or two sentences shown in the lists and previews."
pubDate: 2026-10-01
tags: ["RAG"]        # optional
draft: false         # true = hidden everywhere
---
```

The post appears on the homepage Writing section, at `/writing/`, and at `/writing/my-note/`
automatically, newest first.

## Design system

- **Light palette:** bone paper `#f2efe6`, surface `#fbfaf5`, ink `#11151f`, cobalt accent
  `#1f3cff`, acid lime `#d9f24b`. Body text uses `#414957` / `#5e6675` on paper.
- **Dark palette:** near-black navy `#0b0e15`, surface `#141a28`, warm off-white `#f2efe6`,
  periwinkle accent `#8ea2ff`, same lime. Cobalt panels stay deep blue with white text.
- **Type:** Bricolage Grotesque Variable for display and UI headings, Instrument Serif italic
  for accent phrases, Instrument Sans Variable for body copy, JetBrains Mono Variable for
  labels and metadata.
- **Tokens:** everything semantic lives in `:root` and `html.dark` in `src/styles/global.css`.
  Components reference tokens rather than raw hex values, except fixed brand colours inside
  cobalt panels.
- **Page order:** Hero → Selected work → About → Capabilities → Research → Experience →
  Writing → Contact. Section kickers are numbered `01`–`07` to match.
- **Motion:** short rise-in on hero elements, an orbiting dot on the working-loop card, hover
  lifts on cards and writing rows, and `scale(0.97)` press feedback. Everything collapses under
  `prefers-reduced-motion: reduce`.
- **Theme:** stored in `localStorage` as `theme`; set before first paint in `src/layouts/Base.astro`
  to avoid a flash. Without a stored choice it follows the operating system.
- **Accessibility:** semantic landmarks and heading order, a skip link, 44px+ controls, visible
  focus rings, descriptive link labels, and text kept at 12px or larger for labels and 15px+ for
  body copy.

## Regenerating the Open Graph card

`public/og.png` (1200×630) is rendered from `scripts/og-card.html`, which loads the bundled
fonts from `node_modules`. From the repo root:

```bash
google-chrome --headless=new --disable-gpu --hide-scrollbars \
  --allow-file-access-from-files --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=3000 \
  --screenshot="$PWD/public/og.png" "file://$PWD/scripts/og-card.html"
```

On macOS, use `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome` in place of
`google-chrome`. Check the output image after any headline or palette change.

## Remaining TODOs before publishing

- `astro.config.mjs` → set `site` to the production domain. Canonical URLs and absolute OG image
  URLs then become available; add `@astrojs/sitemap` and a sitemap line in `public/robots.txt`
  at the same time.
- `src/content/projects/*.mdx` → add `links.demo` entries if any project gets a live demo.
- Review the profile copy and featured numbers whenever projects or education status change.

## Deployment

`dist/` is fully static: deploy to Vercel, Netlify, or GitHub Pages (no server, no env vars).
Framework preset: **Astro** (build `npm run build`, output `dist`).
