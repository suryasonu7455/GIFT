# GIFT Autonomous Frontend

Frontend-only React 18 application for GIFT Autonomous, built with Vite, Tailwind CSS v4, React Router, and Lucide icons.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`. Deploy with a static hosting provider such as Vercel or Netlify using `npm run build` as the build command and `dist` as the output directory.

All page content is currently client-side mock data under `src/data/`. Forms simulate submission in the browser; no backend is included.