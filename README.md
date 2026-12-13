# nasakib.github.io

Personal engineering, founder, and research portfolio for **Najmos Sakib** (`@nasakib`), hosted on GitHub Pages at <https://nasakib.github.io>.

## Stack

- **Vite 6** + **React 19** + **TypeScript 5**
- **Tailwind CSS v4**
- **Lucide React** icons
- Automated static deployment via **GitHub Actions** (`.github/workflows/deploy.yml`)

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run typecheck
npm run build
npm run preview
```

## Updating Content

All profile details, flagship projects, benchmarks, publications, stack domains, and timeline entries live in [`src/data/portfolio.ts`](src/data/portfolio.ts). To enable a direct `mailto:` link in the Connect section, set `PROFILE.email` in that file.
