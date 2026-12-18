import type { APIRoute } from 'astro';
import { authenticateAdmin, setAdminSessionCookie } from '../../../lib/auth';
import { checkRateLimit, getClientIp } from '../../../lib/rate-limit';
import { cleanString } from '../../../lib/validation';

export const POST: APIRoute = async ({ request, cookies }) => {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`admin-login:${ip}`, 10, 300_000);
  if (!rate.allowed) {
    return new Response(
      JSON.stringify({ error: 'Too many login attempts. Try again in a few minutes.' }),
      { status: 429, headers: { 'Content-Type': 'application/json' } }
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

  const email = cleanString(body.email, 160);
  const password = typeof body.password === 'string' ? body.password : '';

  const auth = await authenticateAdmin(email, password);
  if (!auth.ok || !auth.email) {
    return new Response(JSON.stringify({ error: auth.error || 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  setAdminSessionCookie(cookies, auth.email);
  return new Response(JSON.stringify({ ok: true, email: auth.email }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
};
