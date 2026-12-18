import type { APIRoute } from 'astro';
import { getAdminSession } from '../../../lib/auth';
import { updateProgram } from '../../../lib/db';
import { cleanString } from '../../../lib/validation';

export const PATCH: APIRoute = async ({ request, cookies }) => {
  if (!getAdminSession(cookies)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const id = cleanString(body.id, 80);
  if (!id) {
    return new Response(JSON.stringify({ error: 'Program id is required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const updates: Record<string, unknown> = {};
  if (typeof body.subtitle_ar === 'string') updates.subtitle_ar = cleanString(body.subtitle_ar, 180);
  if (typeof body.description_ar === 'string')
    updates.description_ar = cleanString(body.description_ar, 1500);
  if (typeof body.is_active === 'boolean') updates.is_active = body.is_active;

  const updated = await updateProgram(id, updates);
  if (!updated) {
    return new Response(JSON.stringify({ error: 'Program not found.' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true, item: updated }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
