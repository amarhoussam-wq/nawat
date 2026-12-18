import type { APIRoute } from 'astro';
import { createSubmission } from '../../lib/db';
import { checkRateLimit, getClientIp } from '../../lib/rate-limit';
import {
  cleanString,
  isValidEmail,
  VALID_SUBMISSION_CATEGORIES,
} from '../../lib/validation';
import type { SubmissionCategory } from '../../lib/types';

export const POST: APIRoute = async ({ request }) => {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`submissions:${ip}`, 5, 60_000);
  if (!rate.allowed) {
    return new Response(
      JSON.stringify({ error: 'Too many submissions. Please wait a minute and try again.' }),
      {
        status: 429,
        headers: {
          'Content-Type': 'application/json',
          'Retry-After': String(rate.retryAfterSeconds),
        },
      }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON payload.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const category = cleanString(body.category, 32) as SubmissionCategory;
  const title = cleanString(body.title, 140);
  const description = cleanString(body.description, 3000);
  const isAnonymous = Boolean(body.is_anonymous);
  const submitterName = isAnonymous ? null : cleanString(body.submitter_name, 100) || null;
  const submitterEmail = isAnonymous ? null : cleanString(body.submitter_email, 160) || null;
  const submitterPhone = isAnonymous ? null : cleanString(body.submitter_phone, 30) || null;

  if (!VALID_SUBMISSION_CATEGORIES.includes(category)) {
    return new Response(JSON.stringify({ error: 'Invalid submission category.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (title.length < 4) {
    return new Response(JSON.stringify({ error: 'Title must be at least 4 characters.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (description.length < 15) {
    return new Response(
      JSON.stringify({ error: 'Description must be at least 15 characters.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  if (submitterEmail && !isValidEmail(submitterEmail)) {
    return new Response(JSON.stringify({ error: 'Invalid email address.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const created = await createSubmission({
    category,
    title,
    description,
    submitter_name: submitterName,
    submitter_email: submitterEmail,
    submitter_phone: submitterPhone,
    is_anonymous: isAnonymous,
  });

  return new Response(JSON.stringify({ ok: true, id: created.id, status: created.status }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
};
