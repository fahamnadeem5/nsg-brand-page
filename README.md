# NSG · Nixor Student Government (sample brand page)

A short, red brand page for the Nixor Student Government at Nixor College: a
hero with the NSG mark and a translucent cabinet photo, a wing marquee, an
identity section with three pillars, a two-photo council section and a footer.
All copy lives in one file. This is not an official Nixor College website.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/saas_landing/index.js (Worker)
```

## Edit it

- `src/content.ts` holds every string and link. Start there.
- Save the two team photos as `public/team/cabinet-1.jpg` (landscape) and
  `public/team/cabinet-2.jpg` (portrait). Photo 1 also shows as the translucent
  hero backdrop. If a photo is missing, the page falls back cleanly and the
  council section shows a short missing-photo note.
- `public/nixor-logo.svg` is the full shark logo used for the icon and
  favicon (`public/favicon.svg`).
- `src/sections/*` are the page sections. `src/App.tsx` stacks them in order:
  Nav, Hero, LogoCloud, Identity, Team, Footer.
- `src/styles.css` holds the design tokens (colours, radii, fonts, keyframes).
  Everything rounded is a squircle via `corner-shape`; true circles use `.round`.
  Bordered surfaces use the `depth` utility instead of a border: an inset edge
  plus a top highlight. The element must be positioned; recolour the edge with
  `--depth-edge`.
- `src/worker/index.ts` is the Cloudflare Worker. `/api/subscribe` is left from
  the starter and is no longer used by the page.

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool (or the Sites API) from this directory.
