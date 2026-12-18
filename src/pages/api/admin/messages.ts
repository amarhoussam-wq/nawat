import type { APIRoute } from 'astro';
import { getAdminSession } from '../../../lib/auth';
import { updateContactMessageStatus } from '../../../lib/db';
import { cleanString, VALID_CONTACT_STATUSES } from '../../../lib/validation';
import type { ContactStatus } from '../../../lib/types';

export const PATCH: APIRoute = async ({ request, cookies }) => {
  if (!getAdminSession(cookies)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const id = cleanString(body.id, 80);
  const status = cleanString(body.status, 20) as ContactStatus;

  if (!id || !VALID_CONTACT_STATUSES.includes(status)) {
    return new Response(JSON.stringify({ error: 'Valid id and message status are required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const updated = await updateContactMessageStatus(id, status);
  if (!updated) {
    return new Response(JSON.stringify({ error: 'Message not found.' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true, item: updated }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
