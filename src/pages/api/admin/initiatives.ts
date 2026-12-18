import type { APIRoute } from 'astro';
import { getAdminSession } from '../../../lib/auth';
import { createInitiative, deleteInitiative, updateInitiative } from '../../../lib/db';
import { cleanString, slugify, VALID_INITIATIVE_STATUSES } from '../../../lib/validation';
import type { InitiativeStatus } from '../../../lib/types';

function unauthorized() {
  return new Response(JSON.stringify({ error: 'Unauthorized' }), {
    status: 401,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!getAdminSession(cookies)) return unauthorized();

  const body = (await request.json()) as Record<string, unknown>;
  const titleAr = cleanString(body.title_ar, 160);
  const titleFr = cleanString(body.title_fr, 160) || titleAr;
  const titleEn = cleanString(body.title_en, 160) || titleAr;
  const summaryAr = cleanString(body.summary_ar, 500);
  const summaryFr = cleanString(body.summary_fr, 500) || summaryAr;
  const summaryEn = cleanString(body.summary_en, 500) || summaryAr;
  const descriptionAr = cleanString(body.description_ar, 2500) || summaryAr;
  const descriptionFr = cleanString(body.description_fr, 2500) || summaryFr;
  const descriptionEn = cleanString(body.description_en, 2500) || summaryEn;
  const status = cleanString(body.status, 30) as InitiativeStatus;
  const programSlug = cleanString(body.program_slug, 50) || 'next-digital';
  const targetDate = cleanString(body.target_date, 30) || null;
  const imageUrl = cleanString(body.image_url, 500) || null;
  const location = cleanString(body.location, 120) || 'El Menia, Algeria';
  const isFeatured = Boolean(body.is_featured);

  if (!titleAr || !summaryAr || !VALID_INITIATIVE_STATUSES.includes(status)) {
    return new Response(JSON.stringify({ error: 'Title, summary, and valid status are required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const slug = `${slugify(titleEn || titleFr || 'initiative')}-${Date.now().toString(36)}`;
  const created = await createInitiative({
    slug,
    status,
    program_slug: programSlug,
    title_ar: titleAr,
    title_fr: titleFr,
    title_en: titleEn,
    summary_ar: summaryAr,
    summary_fr: summaryFr,
    summary_en: summaryEn,
    description_ar: descriptionAr,
    description_fr: descriptionFr,
    description_en: descriptionEn,
    image_url: imageUrl,
    location,
    target_date: targetDate,
    is_featured: isFeatured,
  });

  return new Response(JSON.stringify({ ok: true, item: created }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const PATCH: APIRoute = async ({ request, cookies }) => {
  if (!getAdminSession(cookies)) return unauthorized();

  const body = (await request.json()) as Record<string, unknown>;
  const id = cleanString(body.id, 80);
  if (!id) {
    return new Response(JSON.stringify({ error: 'Initiative id is required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const updates: Record<string, unknown> = {};
  if (typeof body.status === 'string' && VALID_INITIATIVE_STATUSES.includes(body.status as InitiativeStatus)) {
    updates.status = body.status;
  }
  if (typeof body.is_featured === 'boolean') updates.is_featured = body.is_featured;
  if (typeof body.title_ar === 'string') updates.title_ar = cleanString(body.title_ar, 160);
  if (typeof body.summary_ar === 'string') updates.summary_ar = cleanString(body.summary_ar, 500);
  if (typeof body.target_date === 'string') updates.target_date = cleanString(body.target_date, 30);

  const updated = await updateInitiative(id, updates);
  if (!updated) {
    return new Response(JSON.stringify({ error: 'Initiative not found.' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true, item: updated }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const DELETE: APIRoute = async ({ request, cookies }) => {
  if (!getAdminSession(cookies)) return unauthorized();

  const body = (await request.json()) as Record<string, unknown>;
  const id = cleanString(body.id, 80);
  if (!id) {
    return new Response(JSON.stringify({ error: 'Initiative id is required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const deleted = await deleteInitiative(id);
  return new Response(JSON.stringify({ ok: deleted }), {
    status: deleted ? 200 : 404,
    headers: { 'Content-Type': 'application/json' },
  });
};
