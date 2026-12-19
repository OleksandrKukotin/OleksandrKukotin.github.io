# OleksandrKukotin.github.io

My personal site: a CV plus two wishlists, live at **https://oleksandrkukotin.github.io**.

- **`/`**: CV with bio, education, experience, projects, skills and contacts
- **`/gifts`**: gift wishlist where visitors can anonymously reserve a gift, so two people don't buy the same thing
- **`/goals`**: goals wishlist

Built with Angular 21 (standalone components) and Bootstrap 5.3, and hosted on GitHub Pages. Gift reservations are stored in Firebase (Firestore with anonymous Auth).

## Development

Requires Node 24.12 or newer.

```bash
npm ci
npm start       # dev server at http://localhost:4200
npm test        # unit tests (Vitest)
npm run build   # production build into dist/portfolio/browser/
```

## Editing the wishlists

- Gifts are the `gifts` array in `src/app/gifts/gifts.ts`. Every gift needs a unique `id` (lowercase letters, digits and dashes). Reservations are stored under that `id`, so keep it unchanged when renaming a gift.
- A gift's `status` can be set by hand to `Reserved` or `Received`, which overrides any visitor reservation.
- Goals are the `goals` array in `src/app/goals/goals.ts`.

## Gift reservations

- Visitors are signed in anonymously, so only the browser that reserved a gift can cancel it.
- Access is controlled by `firestore.rules`. After editing that file, paste it into the Firebase console under Firestore Database → Rules, or run `firebase deploy --only firestore:rules`.
- The web config in `src/app/firebase.config.ts` is public by design. The API key only works from this site and `localhost:4200`.
- If a visitor loses their browser data and can't cancel a reservation, delete it in the Firebase console under Firestore Database → `reservations`.

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`. It builds the site and publishes it to the `gh-pages` branch, which GitHub Pages serves. The workflow also copies `index.html` to `404.html`, so direct links like `/gifts` work.

## License

[MIT](LICENSE)
