# AKAYUKI Wiki

Community encyclopedia for **AKAYUKI: Steel Blossoms Red** on Roblox.

## Stack

- [Astro](https://astro.build/)
- [Starlight](https://starlight.astro.build/)
- GitHub for source control and content
- Cloudflare Pages for static hosting

## Local development

Requires Node.js 22.12.0 or newer.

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

Connect this repository to Cloudflare Pages:

- Production branch: `main`
- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION=22.12.0`

Cloudflare Pages will rebuild the wiki when commits are pushed to `main`.

## Editorial policy

Only publish information that is verified in-game or supported by reliable sources. Clearly label uncertain information.
