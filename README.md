# Noor

A calm new tab page with a Quranic verse in Arabic and translation, for Chrome, Edge, Firefox and Safari.

Built with [WXT](https://wxt.dev), React and TypeScript. Manifest V3 on every target, `storage` permission only, no background script, no network requests.

> Work in progress. This README is a stub covering setup; full docs come with the final phase.

## Setup

Requires Node 22 or later and pnpm (version pinned in `package.json`).

```sh
corepack enable pnpm   # once, if `pnpm` is not on your PATH
pnpm install
```

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` / `dev:firefox` / `dev:edge` | Watch build into `.output/<browser>-mv3-dev` and open the browser with Noor loaded |
| `pnpm build` / `build:firefox` / `build:edge` / `build:safari` | Production build into `.output/<browser>-mv3` |
| `pnpm build:all` | All four production builds |
| `pnpm zip` / `zip:firefox` / `zip:edge` | Store-ready zip in `.output` |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm verses:build` | Resolve `data/curated.json` against Tanzil files into `src/data` |
| `pnpm verses:test` | Unit tests for the verse build script |

## Load the extension

**Chrome / Edge / Brave / Opera / Vivaldi / Arc**

1. `pnpm build` (or `pnpm build:edge`)
2. Open `chrome://extensions` (`edge://extensions` in Edge) and turn on Developer mode
3. Load unpacked and choose `.output/chrome-mv3` (or `.output/edge-mv3`)
4. Open a new tab, and keep the extension when the browser asks about the changed new tab page

**Firefox**

1. `pnpm build:firefox`
2. Open `about:debugging#/runtime/this-firefox`
3. Load Temporary Add-on and choose `.output/firefox-mv3/manifest.json`
4. Open a new tab
