import type { APIRoute } from 'astro';
import { createContactMessage } from '../../lib/db';
import { checkRateLimit, getClientIp } from '../../lib/rate-limit';
import { cleanString, isValidEmail } from '../../lib/validation';

export const POST: APIRoute = async ({ request }) => {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`contact:${ip}`, 5, 60_000);
  if (!rate.allowed) {
    return new Response(
      JSON.stringify({ error: 'Too many requests. Please wait a minute and try again.' }),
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

  const name = cleanString(body.name, 100);
  const email = cleanString(body.email, 160);
  const subject = cleanString(body.subject, 160);
  const message = cleanString(body.message, 3000);

  if (name.length < 2) {
    return new Response(JSON.stringify({ error: 'Name is required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  if (!isValidEmail(email)) {
    return new Response(JSON.stringify({ error: 'A valid email address is required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  if (subject.length < 3) {
    return new Response(JSON.stringify({ error: 'Subject is required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  if (message.length < 10) {
    return new Response(JSON.stringify({ error: 'Message must be at least 10 characters.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const created = await createContactMessage({ name, email, subject, message });

  return new Response(JSON.stringify({ ok: true, id: created.id }), {
    status: 201,
    headers: { 'Content-Type': 'application/json' },
  });
};
