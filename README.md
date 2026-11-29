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

`tokens/tokens.json` is exported from the Figma library's variables. Don't edit it or `src/styles/tokens.css` by hand: change the variable in Figma, re-export, then run `npm run tokens`.
