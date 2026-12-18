import type { APIRoute } from 'astro';
import { getAdminSession } from '../../../lib/auth';
import { updateSubmissionStatus } from '../../../lib/db';
import { cleanString, VALID_SUBMISSION_STATUSES } from '../../../lib/validation';
import type { SubmissionStatus } from '../../../lib/types';

export const PATCH: APIRoute = async ({ request, cookies }) => {
  if (!getAdminSession(cookies)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const id = cleanString(body.id, 80);
  const status = cleanString(body.status, 40) as SubmissionStatus;
  const adminNotes =
    typeof body.admin_notes === 'string' ? cleanString(body.admin_notes, 1000) : undefined;

  if (!id || !VALID_SUBMISSION_STATUSES.includes(status)) {
    return new Response(JSON.stringify({ error: 'Valid id and submission status are required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const updated = await updateSubmissionStatus(id, status, adminNotes);
  if (!updated) {
    return new Response(JSON.stringify({ error: 'Submission not found.' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify({ ok: true, item: updated }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
