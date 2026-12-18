# Geeggle Frontend (React + TypeScript + Vite) — plain CSS, no Tailwind

```
cp .env.example .env   # VITE_API_URL=http://localhost:8000
npm install
npm run dev
```

## Styling
- `src/styles/gg-site.css` — designer's `style.css` (home, header, footer), scoped under `.gg-site`
- `src/styles/find-jobs.css` — designer's Find Jobs page CSS (`.jobs-page`)
- `src/styles/gg-responsive.css` — mobile/tablet rules + logged-in header states added on top of the designer CSS
- `src/styles/app.css` — plain-CSS export of the former utility classes, used by the pages not yet designed in HTML
  (dashboards, forms, profile, settings…). When you get HTML/CSS for a page, convert it like Home/FindJobs and delete its utilities.
- Images: `public/assets/images/*` (designer's). `job-hero.webp` is referenced by find-job.html but was not in the zip — add it there.

Pages converted to the designer HTML/CSS: Header, Footer, Home, Find Jobs.
Components: see `src/components` (`ui`, `common`, `cards`, `forms`, `Header`, `Footer`).

## Notifications, OTP & social login
Social client IDs and Firebase web config are served by the backend (`GET /api/website/config`); this app only needs `VITE_API_URL`.
See the backend `SETUP_KEYS.md` for every key. Redirect URIs to register: `/auth/callback/google`, `/auth/callback/linkedin`.
Push uses `public/firebase-messaging-sw.js` (must be served from the site root).
