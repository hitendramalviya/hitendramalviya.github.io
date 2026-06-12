# hitendramalviya.com

Personal brand site for Hitendra Malviya — engineering leader, JavaScript expert, and
mentor. A single-page static site built with Next.js 16 (App Router), React 19, and
Tailwind CSS v4, deployed to GitHub Pages from the committed `docs/` directory.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build & deploy

```bash
npm run build    # static export to ./out
npm run deploy   # build + refresh ./docs (GitHub Pages source, keeps CNAME/.nojekyll)
```

Commit the regenerated `docs/` directory to publish.
