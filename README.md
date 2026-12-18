# NAWAT — Youth Digital Platform (El Menia, Algeria)

> **«المستقبل لا ينتظر أحداً، نحن نصنعه معاً.»**  
> **NAWAT — THE FUTURE IS A PROJECT.**

NAWAT is a trilingual (Arabic RTL, French LTR, English LTR) youth digital platform built with **Astro 6**, **Tailwind CSS v4**, and **Supabase PostgreSQL / Auth** (with `@astrojs/node` standalone SSR).

---

## Features

- **Visual Identity**: Deep dark palette (`#090D15`, `#111827`, `#171D29`), `#EF3447` accent, `IBM Plex Sans Arabic` + `Inter` typography, and reduced-motion-safe animations.
- **Trilingual RTL/LTR**:
  - Arabic (Default): `/`, `/vision`, `/programs`, `/initiatives`, `/voice`, `/about`, `/contact`
  - French: `/fr`, `/fr/vision`, `/fr/programs`, `/fr/initiatives`, `/fr/voice`, `/fr/about`, `/fr/contact`
  - English: `/en`, `/en/vision`, `/en/programs`, `/en/initiatives`, `/en/voice`, `/en/about`, `/en/contact`
- **Five Core Programs**: `NAWAT DIGITAL`, `NAWAT INNOVATION`, `NAWAT VOICE`, `NAWAT COMMUNITY`, `NAWAT TALENT`.
- **Initiatives & Projects**: Clear separation between `proposed` (future), `in_progress` (under development), and `completed` projects.
- **Youth Voice (`/voice`)**: Privacy-first submission form with optional anonymity, server-side validation, and rate limiting.
- **Secure Admin Dashboard (`/admin`, `/admin/login`)**: Protected by HTTP-only HMAC-signed session cookies and Supabase Auth, allowing admins to manage initiatives, programs, activities, youth submissions (with all 5 statuses), contact messages, and editable founder/site content.

---

## 1. Local Setup

```bash
npm install
cp .env.example .env
```

Edit `.env` and set at least:
- `ADMIN_SESSION_SECRET` (random 32+ character string)
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` (for local auth when Supabase is not yet connected)

Start the development server:

```bash
npm run dev
```

---

## 2. Supabase Database & Migration Setup

1. Create a new project on [Supabase](https://supabase.com).
2. Open **SQL Editor** in your Supabase dashboard and run the migration script:
   - `supabase/schema.sql`
3. In **Authentication → Users**, create your administrator account (email + password).
4. Copy your project credentials into `.env`:

```env
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
ADMIN_SESSION_SECRET=your-long-random-secret
```

> **Note:** If `SUPABASE_URL` is left empty, the platform runs using a local file-backed development store at `data/local-db.json` (gitignored) so you can test all forms and the admin dashboard immediately.

---

## 3. Build & Deployment

Build for production:

```bash
npm run build
```

Run the standalone Node server:

```bash
node ./dist/server/entry.mjs
```

### Deployment Notes
- Set `NODE_ENV=production` and all `.env` variables in your hosting provider (Node.js VPS, Railway, Render, Fly.io, or Docker).
- Set `PUBLIC_SITE_URL` to your production domain (e.g. `https://NAWAT-elmenia.dz`) for canonical URLs, Open Graph metadata, and sitemap generation.
- For Vercel/Netlify serverless deployment, swap `@astrojs/node` in `astro.config.mjs` with `@astrojs/vercel` or `@astrojs/netlify`.
