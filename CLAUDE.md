# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Overview

Single-page personal site for Hitendra Malviya (hitendramalviya.com), positioned
around GenAI solution architecture and engineering leadership. Next.js 16 App
Router, React 19, TypeScript, Tailwind CSS v4, statically exported and served by
GitHub Pages from the committed `docs/` directory. No UI library: plain JSX,
Tailwind utilities and inline SVG icons.

## Commands

```bash
npm run dev           # dev server at http://localhost:3000
npm run check         # format:check + lint + typecheck + build (same as CI)
npm run format        # Prettier with Tailwind class sorting
npm run deploy        # build + refresh docs/ (re-creates CNAME and .nojekyll)
```

There are no tests. CI (.github/workflows/ci.yml) runs `format:check`, `lint`,
`typecheck` and `build` on pull requests.

## Architecture

- **Content**: `src/content/profile.ts` holds every piece of copy, link and
  profile fact, typed per section. Components, metadata (`app/layout.tsx`),
  JSON-LD (`app/page.tsx`) and `/resume` read from it. Never hardcode copy in
  components. Do not invent achievements or metrics; use `[placeholder]` text
  when a fact is missing.
- **Sections**: `src/components/*.tsx` (`nav`, `hero`, `about`, `expertise`,
  `work`, `leadership`, `journey`, `contact`, `footer`), composed in
  `app/page.tsx`. All are server components; only `resume/print-button.tsx` is
  a client component.
- **Primitives**: `src/components/ui/`: `Container`, `Section` (numbered
  eyebrow + serif title), `ButtonLink` / `buttonClasses` (variants: primary,
  secondary, inverse, inverse-outline), `Tag` / `TagList`. Reuse them instead
  of re-writing class strings. `components/social-links.tsx` renders the
  social icons from the content module.
- **Design tokens**: `src/app/globals.css` `@theme`, the "Ink & Saffron"
  palette (`canvas`, `surface`, `sunken`, `line`, `ink`, `ink-soft`,
  `ink-muted`, `accent`, `accent-ink`, `accent-wash`, `on-ink*`). `accent` is
  only for large text and decoration; use `accent-ink` for small text. Fonts:
  Fraunces (`font-display`) and Inter (`font-sans`). Avoid template tropes:
  gradient text, glow or blur blobs, grid backgrounds.
- Path alias `@/*` points to `./src/*`.

## Deployment

`output: "export"` writes the static site to `out/` (`images.unoptimized: true`).
The deployed artifact is the committed `docs/` directory, which must contain
`CNAME` (hitendramalviya.com) and `.nojekyll`. After any change run
`npm run deploy` and commit `docs/` separately from source changes.

Static images live in `public/` and are referenced with root-absolute paths
(`/hitendra-portrait.webp` for the hero and resume, `/og-image.jpg`
for link previews).
