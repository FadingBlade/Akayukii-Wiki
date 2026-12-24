# AKAYUKI Wiki

Community encyclopedia for **AKAYUKI: Steel Blossoms Red** on Roblox.

## Stack

- [Astro](https://astro.build/)
- [Starlight](https://starlight.astro.build/)
- GitHub for source control and content
- Cloudflare Pages for static hosting

## Local development

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Content

Wiki articles are Markdown or MDX files under `src/content/docs/`. Add images to `public/images/` and reference them using root-relative paths such as `/images/example.png`.

## Deployment

This repository is connected to the Cloudflare Pages project `akayukii-wiki`.

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION=22`

Cloudflare Pages automatically builds and publishes commits pushed to `main`.

## Editorial policy

Only publish information that is verified in-game or supported by reliable sources. Clearly label uncertain information.
