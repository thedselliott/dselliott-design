# dselliott.design

Portfolio site for Don S. Elliott, built with [Astro](https://astro.build) and deployed to Cloudflare Pages.

## Source of truth

The design lives in Figma: **Design Experiments** (pages) and **Portfolio Design System** (library). This repo must match them. Changes start in Figma, or in code and are then pushed back into Figma, and the two are reconciled before anything merges.

## Workflow

1. Work on a branch, never on `main`.
2. Run the site locally with `npm run dev`.
3. Before opening a pull request, run `npm run verify`.
4. Open a pull request. The automated checks run and Cloudflare posts a preview link.
5. Don reviews the preview and approves. Merging to `main` deploys to dselliott.design.

The live site can't be edited directly. It only changes when `main` changes.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Build the static site into `dist/` |
| `npm run tokens` | Regenerate `src/styles/tokens.css` from `tokens/tokens.json` |
| `npm run verify` | Every check the pull request runs: tokens, build, HTML, links, accessibility |

## Tokens

`tokens/tokens.json` is the export of the Figma library's variables, text styles and effect styles. Don't edit it or `src/styles/tokens.css` by hand: change it in Figma, re-export, then run `npm run tokens`.

- Color tokens switch between Light and Dark with the visitor's theme setting.
- Layout tokens use the Mobile values below 1024px and the Desktop values from 1024px up.
- Each Figma text style becomes a class, for example `.t-heading-h2` or `.t-label-handwritten`.
- `tokens/contrast-pairs.json` lists every text and background pairing in the design. The token check recalculates them in Light and Dark and fails if any drops below WCAG AA. Add a pairing whenever the design introduces a new one.

## What belongs in this repo

This repo is public. Everything committed stays visible in its history, even after deletion.

- **Images:** commit web-ready masters only, no larger than about 2× their biggest display size. Never commit original exports, working files or images the site doesn't use.
- **No secrets:** no API keys, tokens, passwords or `.env` files. Secret scanning with push protection is on and will block them.
- **No private material:** no résumés, notes, client files or Figma exports beyond what the site publishes.

## Copyright

© 2026 Don S. Elliott. All rights reserved. The code, text and images in this repository may not be copied or reused without permission. Client work is shown with the original clients' brands and remains theirs.
