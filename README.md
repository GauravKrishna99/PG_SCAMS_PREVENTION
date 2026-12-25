# RentShield - Playful Housing Marketplace

A responsive, interactive static prototype for a student-housing trust platform.

## Project Structure

- `web/` - Static web app (`index.html`, `app.js`, `styles.css`, `assets/`)
- `slides/` - Pitch deck reference screenshots
- `.github/workflows/pages.yml` - GitHub Pages deploy (serves `web/`)
- `vercel.json` - Vercel config (serves `web/`, no build step)

## Run Locally

```bash
python3 -m http.server 4173 --directory web
```

Then visit `http://localhost:4173`.

## Deploy on GitHub Pages

1. Push this folder to a GitHub repository (default branch: `main`).
2. In the repo: **Settings -> Pages -> Source: GitHub Actions**.
3. The workflow deploys `web/` automatically on every push to `main` (or run it manually from the Actions tab).

## Deploy on Vercel

Import the repository in Vercel - `vercel.json` serves `web/` with no extra configuration.
