import type { APIRoute } from 'astro';
import { getAdminSession } from '../../../lib/auth';
import { createActivity, deleteActivity } from '../../../lib/db';
import { cleanString } from '../../../lib/validation';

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
  const descriptionAr = cleanString(body.description_ar, 1500);
  const descriptionFr = cleanString(body.description_fr, 1500) || descriptionAr;
  const descriptionEn = cleanString(body.description_en, 1500) || descriptionAr;
  const eventDate = cleanString(body.event_date, 40) || '2026';
  const location = cleanString(body.location, 120) || 'El Menia, Algeria';
  const imageUrl = cleanString(body.image_url, 500) || null;
  const status = body.status === 'completed' ? 'completed' : 'upcoming';

  if (!titleAr || !descriptionAr) {
    return new Response(JSON.stringify({ error: 'Title and description are required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const created = await createActivity({
    title_ar: titleAr,
    title_fr: titleFr,
    title_en: titleEn,
    description_ar: descriptionAr,
    description_fr: descriptionFr,
    description_en: descriptionEn,
    event_date: eventDate,
    location,
    image_url: imageUrl,
    status,
  });

  return new Response(JSON.stringify({ ok: true, item: created }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
};

export const DELETE: APIRoute = async ({ request, cookies }) => {
  if (!getAdminSession(cookies)) return unauthorized();

  const body = (await request.json()) as Record<string, unknown>;
  const id = cleanString(body.id, 80);
  if (!id) {
    return new Response(JSON.stringify({ error: 'Activity id is required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const deleted = await deleteActivity(id);
  return new Response(JSON.stringify({ ok: deleted }), {
    status: deleted ? 200 : 404,
    headers: { 'Content-Type': 'application/json' },
  });
};
