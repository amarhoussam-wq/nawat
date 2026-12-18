import crypto from 'node:crypto';
import type { AstroCookies } from 'astro';

export const SESSION_COOKIE_NAME = 'next_admin_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

interface SessionPayload {
  email: string;
  exp: number;
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    import.meta.env.ADMIN_SESSION_SECRET ||
    'dev-only-insecure-secret-change-in-env'
  );
}

function signPayload(payloadB64: string): string {
  return crypto.createHmac('sha256', getSessionSecret()).update(payloadB64).digest('base64url');
}

export function createSessionToken(email: string): string {
  const payload: SessionPayload = {
    email,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = signPayload(payloadB64);
  return `${payloadB64}.${signature}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [payloadB64, signature] = token.split('.');
  if (!payloadB64 || !signature) return null;

  const expectedSig = signPayload(payloadB64);
  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as SessionPayload;
    if (!parsed.email || typeof parsed.exp !== 'number' || parsed.exp < Date.now()) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getAdminSession(cookies: AstroCookies): SessionPayload | null {
  const token = cookies.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function setAdminSessionCookie(
  cookies: AstroCookies,
  email: string,
  isHttps = false
): void {
  const token = createSessionToken(email);
  cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
    maxAge: SESSION_TTL_MS / 1000,
  });
}

export function clearAdminSessionCookie(cookies: AstroCookies): void {
  cookies.delete(SESSION_COOKIE_NAME, { path: '/' });
}

export async function authenticateAdmin(
  email: string,
  password: string
): Promise<{ ok: boolean; email?: string; error?: string }> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !password) {
    return { ok: false, error: 'Email and password are required.' };
  }

  const rawEmail = process.env.ADMIN_EMAIL || import.meta.env.ADMIN_EMAIL || '';
  const rawPass = process.env.ADMIN_PASSWORD || import.meta.env.ADMIN_PASSWORD || '';
  const envEmail = rawEmail.trim().replace(/^["']|["']$/g, '').trim().toLowerCase();
  const envPass = rawPass.trim().replace(/^["']|["']$/g, '').trim();

  if (!envEmail || !envPass) {
    return {
      ok: false,
      error: 'Admin credentials are not configured. Set ADMIN_EMAIL and ADMIN_PASSWORD in .env.',
    };
  }

  if (cleanEmail === envEmail && password === envPass) {
    return { ok: true, email: cleanEmail };
  }

  return { ok: false, error: 'Invalid credentials.' };
}
