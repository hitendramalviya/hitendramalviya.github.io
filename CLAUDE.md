# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Single-page personal brand site for Hitendra Malviya (hitendramalviya.com). Built with
Next.js 16 App Router, React 19, and Tailwind CSS v4, statically exported and served via
GitHub Pages. No UI component library — plain JSX + Tailwind utilities and inline SVG
icons.

## Commands

```bash
npm run dev      # local dev server at http://localhost:3000
npm run build    # static export -> ./out (output: "export" in next.config.ts)
npm run lint     # eslint . (flat config in eslint.config.mjs; Next 16 removed `next lint`)
npm run deploy   # build + refresh docs/ (re-creates CNAME and .nojekyll)
```

There are no tests.

## Architecture

- `src/app/page.tsx` composes the whole site from section components in
  `src/components/`: `nav` (floating anchor nav), `hero` (split layout + stat strip),
  `about` (executive summary + leadership impact), `expertise` (bento grid),
  `work` (case studies: challenge/approach/impact), `leadership` (mentorship &
  governance pillars), `journey` (career timeline), `contact`, `footer`, plus shared
  `section-heading` and `icons` (inline SVG set — Lucide-style line icons and Simple
  Icons brand paths; no icon dependency). All copy and social links are hardcoded in
  these components — there is no CMS, data layer, or routing beyond this single page.
- Everything is a server component; the page ships no client-side interactivity
  (anchor links are native).
- Design tokens live in `src/app/globals.css` as Tailwind v4 `@theme inline` variables
  (`--color-base/surface/raised/edge/ink/soft/faint/accent/accent-soft/glow`,
  `--font-sans`, `--font-display`) — there is no `tailwind.config.ts` (Tailwind v4 is
  CSS-configured). The palette is midnight navy with an electric-blue (`accent`) /
  sky-cyan (`glow`) accent pair. Use these token utilities (`bg-surface`, `text-soft`,
  `text-glow`, `bg-accent`, `font-display`, …) rather than raw hex values or stock
  Tailwind palette colors.
- `src/app/layout.tsx` loads Inter (`--font-inter`) and Space Grotesk
  (`--font-space-grotesk`) via `next/font/google` and defines site metadata/OG tags.
- Path alias `@/*` -> `./src/*` (tsconfig).

## Deployment

`output: "export"` produces a static site in `out/` (with `images.unoptimized: true`
since the export has no image optimizer). The deployed artifact is the committed
`docs/` directory (GitHub Pages source), which must contain `CNAME`
(hitendramalviya.com) and `.nojekyll`. After any change, run `npm run deploy` — it
rebuilds and regenerates `docs/` including both files, then commit the refreshed
`docs/`.

Static images (e.g. `me.jpg`) are referenced with root-absolute paths like `/me.jpg`
and live in `public/`.
