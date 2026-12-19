# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal CV/portfolio website hosted on GitHub Pages at `OleksandrKukotin.github.io`. Built with Angular 21 (standalone components) and Bootstrap 5.3.

## Commands

```bash
npm start          # dev server at localhost:4200
npm run build      # production build → dist/portfolio/browser/
npm test           # run unit tests via vitest
npm run watch      # build in watch mode (development config)
```

After changing `angular.json` or `styles.css`, restart the dev server — hot reload does not pick up those changes.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the app and pushes `dist/portfolio/browser/` to the `gh-pages` branch via `peaceiris/actions-gh-pages`. GitHub Pages serves from the `gh-pages` branch. No PAT required — the workflow uses the built-in `GITHUB_TOKEN`.

## Architecture

Routed app with a shell component and one component per page:

- `src/app/app.ts` / `app.html` — shell: navbar, `<router-outlet>`, footer. CV nav links use `routerLink="/"` with `fragment`, so they work from any page
- `src/app/app.routes.ts` — `''` → CV, `gifts`, `goals`; unknown paths redirect to `''`. Anchor scrolling is enabled in `app.config.ts`
- `src/app/cv/` — the CV page: Bio, Education, Experience, Projects, Skills, Contact. `cv.css` holds the contact label style (`.contact-label`)
- `src/app/gifts/` — gift wishlist; items are the `gifts` array in `gifts.ts`. Each item's `id` keys its reservation in Firestore, so keep it stable. Visitors reserve gifts through `reservations.ts` (Firestore + anonymous Firebase Auth, so only the reserving browser can cancel); the config is in `src/app/firebase.config.ts` and reservations are off while its `apiKey` is empty. Access rules are in `firestore.rules`. The route is lazy-loaded to keep Firebase out of the initial bundle
- `src/app/goals/` — goals wishlist; items are the `goals` array in `goals.ts`
- `src/app/app.css` — shell styles: navbar (`.cv-navbar`), footer (`.cv-footer`)
- `src/styles.css` — **global** Bootstrap overrides, the color palette and shared utilities (`.ls-wide`, `.cv-link`). Use this file for anything that needs to override Bootstrap or be shared between pages, since Angular's emulated encapsulation adds attribute selectors to component styles
- `angular.json` — Bootstrap CSS is loaded here under `styles`, before `src/styles.css`

GitHub Pages has no SPA fallback, so the deploy workflow copies `index.html` to `404.html` to make deep links like `/gifts` load the app.

## Color palette

| Variable | Hex | Role |
|---|---|---|
| `--cv-navy` | `#364958` | Navbar, footer, headings, body text |
| `--cv-dark-teal` | `#3b6064` | Link hover, badge text |
| `--cv-teal` | `#55828b` | Links, accents |
| `--cv-sage` | `#87bba2` | Muted text, section labels |
| `--cv-light` | `#c9e4ca` | Borders, badge backgrounds |

CSS variables are defined in `:root` in `src/styles.css`.

## Tests

`src/app/app.spec.ts` uses Angular `TestBed` with vitest. Run a single test file:

```bash
npx vitest run src/app/app.spec.ts
```

## IDE

The project is opened in JetBrains IDE (`.idea/` present). The `.idea/` directory is intentionally untracked by git.
