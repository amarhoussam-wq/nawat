# NAWAT — Youth Digital Platform (El Menia, Algeria)

> **«المستقبل لا ينتظر أحداً، نحن نصنعه معاً.»**  
> **NAWAT — THE FUTURE IS A PROJECT.**

NAWAT is a trilingual (Arabic RTL, French LTR, English LTR) youth digital platform built with **Astro 6**, **Tailwind CSS v4**, and **MongoDB** (with `@astrojs/node` standalone SSR).

---

## Features

- **Visual Identity**: Deep obsidian palette (`#090D15`, `#111827`, `#171D29`), `#EF3447` accent, `IBM Plex Sans Arabic` + `Inter` typography, and realistic 3D tilt / magnetic / reduced-motion-safe animations.
- **Trilingual RTL/LTR**:
  - Arabic (Default): `/`, `/vision`, `/programs`, `/initiatives`, `/voice`, `/about`, `/contact`
  - French: `/fr`, `/fr/vision`, `/fr/programs`, `/fr/initiatives`, `/fr/voice`, `/fr/about`, `/fr/contact`
  - English: `/en`, `/en/vision`, `/en/programs`, `/en/initiatives`, `/en/voice`, `/en/about`, `/en/contact`
- **Five Core Programs**: `NAWAT DIGITAL`, `NAWAT INNOVATION`, `NAWAT VOICE`, `NAWAT COMMUNITY`, `NAWAT TALENT`.
- **Initiatives & Projects**: Clear separation between `proposed` (future), `in_progress` (under development), and `completed` projects.
- **Youth Voice (`/voice`)**: Privacy-first submission form with optional anonymity, server-side validation, and rate limiting.
- **Secure Admin Dashboard (`/admin`, `/admin/login`)**: Protected by HTTP-only HMAC-signed session cookies, allowing admins to manage initiatives, programs, activities, youth submissions (with all 5 statuses), contact messages, and editable founder/site content.

---

## 1. Local Setup

```bash
npm install
cp .env.example .env
```

Edit `.env` and set:
- `ADMIN_SESSION_SECRET` (random 32+ character string)
- `ADMIN_EMAIL` and `ADMIN_PASSWORD`
- `MONGODB_URI` (optional locally; if empty, uses `data/local-db.json` for development)

Start the development server:

```bash
npm run dev
```

---

## 2. MongoDB Setup (Coolify or MongoDB Atlas)

No SQL migration script is needed. When `MONGODB_URI` is provided, NAWAT automatically connects and seeds the initial collections (`programs`, `initiatives`, `activities`, `youth_submissions`, `contact_messages`, `site_content`) on first access.

Set these environment variables:

```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/?retryWrites=true&w=majority
MONGODB_DB_NAME=nawat
```

*(If deploying MongoDB inside Coolify, create a **MongoDB** database resource in Coolify and copy its internal or public connection string into `MONGODB_URI`.)*

---

## 3. Deployment on Coolify (Docker)

1. In Coolify, create a **New Resource → Public Repository** pointing to `https://github.com/amarhoussam-wq/nawat.git` (`main` branch).
2. Set **Build Pack** to **Dockerfile** (uses the included `Dockerfile` on `HOST=0.0.0.0` and `PORT=4321`).
3. Under **Environment Variables**, add:
   - `PUBLIC_SITE_URL` (e.g. `https://nawat-elmenia.dz`)
   - `MONGODB_URI` (your MongoDB connection string from Coolify MongoDB or MongoDB Atlas)
   - `MONGODB_DB_NAME=nawat`
   - `ADMIN_SESSION_SECRET` (32+ random characters)
   - `ADMIN_EMAIL` & `ADMIN_PASSWORD`
4. Set **Port Exposes** to `4321` and attach your domain.
5. Click **Deploy**.
