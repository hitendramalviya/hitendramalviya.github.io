# hitendramalviya.com

Personal site of **Hitendra Malviya**: Technical Director at Comviva and GenAI
solution architect. It is a static, single-page site with a printable one-page
resume at `/resume`.

Built with Next.js 16 (App Router, static export), React 19, TypeScript and
Tailwind CSS v4. Served by GitHub Pages from the committed `docs/` directory.

## Getting started

Requires Node.js 20.9+ (`.nvmrc` pins 22).

```bash
npm ci
npm run dev        # http://localhost:3000
```

## Scripts

| Script                 | What it does                                              |
| ---------------------- | --------------------------------------------------------- |
| `npm run dev`          | Local dev server                                          |
| `npm run build`        | Static export to `out/`                                   |
| `npm run lint`         | ESLint (Next.js core-web-vitals + TypeScript rules)       |
| `npm run typecheck`    | Generate route types, then `tsc --noEmit`                 |
| `npm run format`       | Prettier (with Tailwind class sorting)                    |
| `npm run format:check` | Prettier in check mode, as run in CI                      |
| `npm run check`        | Every gate above, in CI order                             |
| `npm run deploy`       | Build and refresh `docs/` (keeps `CNAME` and `.nojekyll`) |

CI (`.github/workflows/ci.yml`) runs format check, lint, typecheck and build
on every pull request.

## Project structure

```
src/
  app/                 routes: home page, /resume, robots.txt, sitemap.xml
  content/profile.ts   all copy, links and profile facts (single source of truth)
  components/          page sections (hero, about, expertise, work, ...)
  components/ui/       primitives: Container, Section, ButtonLink, Tag
  lib/cn.ts            class-name helper
```

To change what the site says, edit `src/content/profile.ts`. Components,
page metadata, the JSON-LD `Person` record and the resume all read from it.

## Design system: Ink & Saffron

Tokens live in `src/app/globals.css` (`@theme`). Use the token utilities
(`bg-canvas`, `text-ink-soft`, `text-accent-ink`, …), never raw hex values.

| Token                                    | Use                                    | Contrast on canvas |
| ---------------------------------------- | -------------------------------------- | ------------------ |
| `canvas` `#f6f1e7`                       | page background                        | n/a                |
| `surface` / `sunken`                     | raised and recessed panels             | n/a                |
| `line` / `line-strong`                   | hairlines and borders                  | n/a                |
| `ink` `#16150f`                          | headings, primary text                 | 16.3:1             |
| `ink-soft` `#48443b`                     | body text                              | 8.6:1              |
| `ink-muted` `#66604f`                    | secondary labels                       | 5.6:1              |
| `accent-ink` `#9c4a12`                   | accent text and links                  | 5.5:1              |
| `accent` `#c8691f`                       | large display text and decoration only | 3.4:1              |
| `on-ink`, `on-ink-soft`, `on-ink-accent` | text on the dark contact block         | 8.4:1 or more      |

Type: Fraunces (display serif) and Inter (body), loaded with `next/font`.
Focus rings come from one global `:focus-visible` rule. Override the colour
per section with `--focus-ring`. Reduced-motion preferences are respected.

## Deploying

```bash
npm run deploy
git add docs && git commit -m "Rebuild docs"
```

GitHub Pages serves `docs/` on the `pages/hitendramalviya.com` branch.
