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

## Website scope

The website presents GIFT Autonomous College information in a responsive, multi-page frontend. The planned and implemented website experience includes:

- **Home:** Hero carousel, recognition badges, institute highlights, achievement counters, campus features, news/articles, recruiter showcase, and campus location map.
- **Institute information:** About the institute, awards and achievements, infrastructure, and on-campus hostels.
- **Admissions:** Admission inquiry form with client-side validation and a simulated submission confirmation.
- **Fees:** Fee inquiry information and an online fee information page with bank transfer details and copy-to-clipboard controls.
- **Placements:** Searchable recruiter information, placement assistance guidelines, and student development and placement-readiness details.
- **Shared site experience:** Responsive navigation, contact information, footer links, local visual assets, and a scroll-to-top control.

All page content is currently client-side mock data under `src/data/`. Forms simulate submission in the browser; the frontend does not include a PHP backend, database, API integration, or payment processing. These can be connected or implemented separately if included in a future project phase.