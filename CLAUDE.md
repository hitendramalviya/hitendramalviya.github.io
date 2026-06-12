# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Single-page personal brand site for Hitendra Malviya (hitendramalviya.com). Built with
Next.js 15 App Router, React 19 (RC), and MUI v6, statically exported and served via
GitHub Pages.

## Commands

```bash
npm run dev      # local dev server at http://localhost:3000
npm run build    # static export -> ./out (output: "export" in next.config.ts)
npm run lint     # next lint (eslint-config-next + typescript rules)
```

There are no tests.

## Dependency install

`npm install` requires `legacy-peer-deps=true` (set in `.npmrc`). This is intentional:
React 19 RC is paired with React 18 `@types`, so a strict peer-dep resolution fails.
Do not remove this.

## Architecture

- The entire visible site is one server component: `src/app/page.tsx`. All copy (bio,
  expertise, achievements, social links, the workshop registration button URL) is
  hardcoded inline as MUI components — there is no CMS, data layer, or routing beyond
  this single page. Content edits happen directly in this file.
- `src/app/layout.tsx` wires up MUI for the App Router: `AppRouterCacheProvider`
  (`@mui/material-nextjs/v15-appRouter`) + `ThemeProvider` + `CssBaseline`, and loads
  the Roboto font via `next/font` exposed as the `--font-roboto` CSS variable.
- `src/theme.ts` is the MUI theme (marked `"use client"`); it only sets the font family
  to the `--font-roboto` variable. Colors are applied per-component via `sx` props in
  `page.tsx`, not centralized in the theme.
- Path alias `@/*` -> `./src/*` (tsconfig).

## Deployment

`output: "export"` produces a static site in `out/`. The deployed artifact lives in the
committed `docs/` directory (GitHub Pages source), which includes `CNAME`
(hitendramalviya.com) and `.nojekyll`. After a content change, rebuild and update `docs/`
with the new export — note that `docs/` is hand-maintained build output committed to the
repo, so keep `CNAME` and `.nojekyll` intact when refreshing it.

Static images (e.g. `me.jpg`) are referenced with root-absolute paths like `/me.jpg` and
live in `public/`.
