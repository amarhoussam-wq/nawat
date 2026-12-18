-- NEXT Platform — Supabase PostgreSQL Schema & Row-Level Security
-- Location: El Menia, Algeria

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Program Areas (5 core pillars)
CREATE TABLE IF NOT EXISTS public.programs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  order_index INTEGER NOT NULL DEFAULT 0,
  title_ar TEXT NOT NULL,
  title_fr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  subtitle_ar TEXT NOT NULL,
  subtitle_fr TEXT NOT NULL,
  subtitle_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_fr TEXT NOT NULL,
  description_en TEXT NOT NULL,
  details_ar JSONB NOT NULL DEFAULT '[]'::jsonb,
  details_fr JSONB NOT NULL DEFAULT '[]'::jsonb,
  details_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  icon TEXT NOT NULL DEFAULT 'code',
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Initiatives & Projects (strictly distinguishes proposed, in_progress, completed)
CREATE TABLE IF NOT EXISTS public.initiatives (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('proposed', 'in_progress', 'completed')) DEFAULT 'proposed',
  program_slug TEXT NOT NULL DEFAULT 'next-digital',
  title_ar TEXT NOT NULL,
  title_fr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  summary_ar TEXT NOT NULL,
  summary_fr TEXT NOT NULL,
  summary_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_fr TEXT NOT NULL,
  description_en TEXT NOT NULL,
  image_url TEXT,
  location TEXT NOT NULL DEFAULT 'El Menia, Algeria',
  target_date TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Activities & Events
CREATE TABLE IF NOT EXISTS public.activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_ar TEXT NOT NULL,
  title_fr TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_ar TEXT NOT NULL,
  description_fr TEXT NOT NULL,
  description_en TEXT NOT NULL,
  event_date TEXT NOT NULL,
  location TEXT NOT NULL DEFAULT 'El Menia, Algeria',
  image_url TEXT,
  status TEXT NOT NULL CHECK (status IN ('upcoming', 'completed')) DEFAULT 'upcoming',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Youth Voice Submissions (Private — never publicly readable)
CREATE TABLE IF NOT EXISTS public.youth_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL CHECK (category IN ('concern', 'initiative', 'activity', 'idea', 'participation')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  submitter_name TEXT,
  submitter_email TEXT,
  submitter_phone TEXT,
  is_anonymous BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL CHECK (status IN ('New', 'Under Review', 'Accepted for Further Study', 'Completed', 'Rejected')) DEFAULT 'New',
  admin_notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Contact Messages (Private — never publicly readable)
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('unread', 'read', 'replied', 'archived')) DEFAULT 'unread',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Editable Site & Founder Content
CREATE TABLE IF NOT EXISTS public.site_content (
  key TEXT PRIMARY KEY,
  value_json JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable Row Level Security on all tables
ALTER TABLE public.programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.initiatives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.youth_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (only non-sensitive public content)
CREATE POLICY "Public can read active programs"
  ON public.programs FOR SELECT
  USING (is_active = true);

CREATE POLICY "Public can read initiatives"
  ON public.initiatives FOR SELECT
  USING (true);

CREATE POLICY "Public can read activities"
  ON public.activities FOR SELECT
  USING (true);

CREATE POLICY "Public can read site content"
  ON public.site_content FOR SELECT
  USING (true);

-- Public Insert Policies (rate-limited & validated via Astro API routes)
CREATE POLICY "Public can insert youth submissions"
  ON public.youth_submissions FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Public can insert contact messages"
  ON public.contact_messages FOR INSERT
  WITH CHECK (true);

-- Authenticated Admin Policies (via Supabase Auth JWT)
CREATE POLICY "Authenticated admins manage programs"
  ON public.programs FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated admins manage initiatives"
  ON public.initiatives FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated admins manage activities"
  ON public.activities FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated admins manage submissions"
  ON public.youth_submissions FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated admins manage contact messages"
  ON public.contact_messages FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated admins manage site content"
  ON public.site_content FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);
