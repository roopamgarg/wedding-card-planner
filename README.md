# Wedding Card Planner

Monorepo for **Invitee** — wedding invitation management.

## Structure

```
apps/
  web/          Next.js app (landing page + future product UI)
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Static export to `apps/web/out` |
| `npm run lint` | Lint the web app |

## Deploy

GitHub Actions builds the static export from `apps/web` and deploys to GitHub Pages on pushes to `main`.
